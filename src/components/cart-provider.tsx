"use client";
import { measure } from "./measurement";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import type { Product, Locale } from "@/lib/catalog";
import {
  BAG_LIMITS,
  applyBagAdditions,
  applyBagQuantity,
  applyPaidOrder,
  bagErrorMessage,
  bagLimitError,
  readSavedBag,
  refreshBagDisplay,
  safeProductSlug,
  type BagAddition,
  type BagError,
  type BagItem,
  type SavedPiece,
} from "@/lib/bag-state";
import { resolveSavedProducts } from "@/lib/client-product-resolution";

export type { BagItem } from "@/lib/bag-state";
type CartState = {
  items: BagItem[];
  saved: string[];
  savedEntries: SavedPiece[];
  hydrated: boolean;
  message: string;
  refreshing: boolean;
  refreshError: string;
  limitError: BagError | null;
  add: (product: Product, variantId: string, quantity?: number) => boolean;
  addMany: (additions: readonly BagAddition[]) => boolean;
  update: (key: string, quantity: number) => boolean;
  remove: (key: string) => void;
  toggleSaved: (id: string, slug?: string) => boolean;
  rememberSavedProducts: (products: readonly Product[]) => void;
  refreshItems: () => void;
  clear: () => void;
  rememberOrder: (orderId: string) => void;
  completeOrder: (
    orderId: string,
    lines: readonly { variantId: string; quantity: number }[],
  ) => void;
  notify: (message: string) => void;
};
const Context = createContext<CartState | null>(null);
const STORAGE = "arabiansouq-bag-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const locale: Locale = pathname?.split("/")[1] === "ar" ? "ar" : "en";
  const [items, setItems] = useState<BagItem[]>([]);
  const [savedEntries, setSavedEntries] = useState<SavedPiece[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [message, setMessage] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState("");
  const [refreshedFor, setRefreshedFor] = useState("");
  const [refreshRevision, setRefreshRevision] = useState(0);
  const itemsRef = useRef<BagItem[]>([]);
  const savedRef = useRef<SavedPiece[]>([]);
  const hydratedRef = useRef(false);
  const completedOrdersRef = useRef<string[]>([]);
  const pendingOrdersRef = useRef<string[]>([]);

  const commitItems = useCallback((next: BagItem[]) => {
    itemsRef.current = next;
    setItems(next);
  }, []);
  const commitSaved = useCallback((next: SavedPiece[]) => {
    savedRef.current = next;
    setSavedEntries(next);
  }, []);
  const showError = useCallback(
    (error: BagError) => setMessage(bagErrorMessage(error, locale)),
    [locale],
  );

  useEffect(() => {
    try {
      const restored = readSavedBag(
        JSON.parse(localStorage.getItem(STORAGE) || "{}"),
      );
      completedOrdersRef.current = restored.completedOrders;
      pendingOrdersRef.current = restored.pendingOrders;
      commitItems(restored.items);
      commitSaved(restored.savedEntries);
    } catch {
      /* A malformed preference cannot break browsing. */
    }
    hydratedRef.current = true;
    setHydrated(true);
  }, [commitItems, commitSaved]);
  useEffect(() => {
    if (hydrated)
      try {
        localStorage.setItem(
          STORAGE,
          JSON.stringify({
            version: 3,
            completedOrders: completedOrdersRef.current,
            pendingOrders: pendingOrdersRef.current,
            items,
            saved: savedEntries.map((piece) => piece.id),
            savedEntries,
          }),
        );
      } catch {
        /* Private browsing or full storage does not disable the bag. */
      }
  }, [items, savedEntries, hydrated]);
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 5500);
    return () => clearTimeout(timer);
  }, [message]);

  const liveSignature = items
    .filter((item) => !item.sample || !!item.commerceVariantId)
    .map((item) => item.slug + ":" + item.variantId)
    .sort()
    .join("|");
  const refreshKey = locale + "|" + liveSignature;
  useEffect(() => {
    if (!hydrated) return;
    if (!liveSignature) {
      setRefreshing(false);
      setRefreshError("");
      setRefreshedFor(refreshKey);
      return;
    }
    const controller = new AbortController();
    const handles = [
      ...new Set(
        itemsRef.current
          .filter((item) => !item.sample || !!item.commerceVariantId)
          .map((item) => item.slug),
      ),
    ];
    setRefreshing(true);
    setRefreshError("");
    resolveSavedProducts(handles, locale, controller.signal)
      .then((products) => {
        if (controller.signal.aborted) return;
        commitItems(refreshBagDisplay(itemsRef.current, products, locale));
        setRefreshedFor(refreshKey);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setRefreshError(
          locale === "ar"
            ? "تعذّر تحديث تفاصيل الحقيبة. اختياراتك محفوظة؛ أعد المحاولة قبل الدفع."
            : "Your bag details could not be refreshed. Your selection is saved; retry before checkout.",
        );
        setRefreshedFor(refreshKey);
      })
      .finally(() => {
        if (!controller.signal.aborted) setRefreshing(false);
      });
    return () => controller.abort();
  }, [
    hydrated,
    locale,
    liveSignature,
    refreshKey,
    refreshRevision,
    commitItems,
  ]);

  const addMany = useCallback(
    (additions: readonly BagAddition[]): boolean => {
      if (!hydratedRef.current) {
        showError("not_ready");
        return false;
      }
      const result = applyBagAdditions(itemsRef.current, additions);
      if (!result.ok) {
        showError(result.error);
        return false;
      }
      for (const { product, variantId, quantity = 1 } of additions) {
        const price =
          product.variants.find((v) => v.id === variantId)?.price ??
          product.price;
        measure(product.sample ? "preview_add" : "add_to_cart", {
          product: product.slug,
          variant: variantId,
          quantity,
          value: price * quantity,
        });
      }
      commitItems(result.items);
      return true;
    },
    [commitItems, showError],
  );
  const add = useCallback(
    (product: Product, variantId: string, quantity = 1) =>
      addMany([{ product, variantId, quantity }]),
    [addMany],
  );
  const update = useCallback(
    (key: string, quantity: number): boolean => {
      const before = itemsRef.current.find((i) => i.key === key);
      const result = applyBagQuantity(itemsRef.current, key, quantity);
      if (!result.ok) {
        showError(result.error);
        return false;
      }
      if (before && quantity !== before.quantity && !before.sample) {
        const delta = Math.abs(quantity - before.quantity);
        measure(
          quantity > before.quantity ? "add_to_cart" : "remove_from_cart",
          {
            product: before.slug,
            variant: before.variantId,
            quantity: delta,
            value: delta * before.price,
          },
        );
      }
      commitItems(result.items);
      return true;
    },
    [commitItems, showError],
  );
  const remove = useCallback(
    (key: string) => {
      const item = itemsRef.current.find((i) => i.key === key);
      if (item && !item.sample)
        measure("remove_from_cart", {
          product: item.slug,
          variant: item.variantId,
          quantity: item.quantity,
          value: item.quantity * item.price,
        });
      commitItems(itemsRef.current.filter((i) => i.key !== key));
    },
    [commitItems],
  );
  const toggleSaved = useCallback(
    (id: string, slug?: string): boolean => {
      if (!hydratedRef.current) {
        showError("not_ready");
        return false;
      }
      const current = savedRef.current;
      if (current.some((piece) => piece.id === id)) {
        measure("remove_saved", { product: slug || id });
        commitSaved(current.filter((piece) => piece.id !== id));
        return true;
      }
      if (current.length >= BAG_LIMITS.saved) {
        showError("saved_limit");
        return false;
      }
      measure("add_to_wishlist", { product: slug || id });
      commitSaved([
        ...current,
        { id, ...(safeProductSlug(slug) ? { slug } : {}) },
      ]);
      return true;
    },
    [commitSaved, showError],
  );
  const rememberSavedProducts = useCallback(
    (products: readonly Product[]) => {
      const known = new Map(
        products.map((product) => [product.id, product.slug]),
      );
      let changed = false;
      const next = savedRef.current.map((piece) => {
        const slug = known.get(piece.id);
        if (!piece.slug && safeProductSlug(slug)) {
          changed = true;
          return { ...piece, slug };
        }
        return piece;
      });
      if (changed) commitSaved(next);
    },
    [commitSaved],
  );
  const rememberOrder = useCallback(
    (orderId: string) => {
      if (
        !hydratedRef.current ||
        completedOrdersRef.current.includes(orderId) ||
        pendingOrdersRef.current.includes(orderId)
      )
        return;
      pendingOrdersRef.current = [...pendingOrdersRef.current, orderId].slice(
        -25,
      );
      commitItems([...itemsRef.current]);
    },
    [commitItems],
  );
  const completeOrder = useCallback(
    (
      orderId: string,
      lines: readonly { variantId: string; quantity: number }[],
    ) => {
      if (
        !hydratedRef.current ||
        completedOrdersRef.current.includes(orderId) ||
        !pendingOrdersRef.current.includes(orderId)
      )
        return;
      pendingOrdersRef.current = pendingOrdersRef.current.filter(
        (id) => id !== orderId,
      );
      completedOrdersRef.current = [
        ...completedOrdersRef.current,
        orderId,
      ].slice(-100);
      commitItems(applyPaidOrder(itemsRef.current, lines));
    },
    [commitItems],
  );
  const saved = useMemo(
    () => savedEntries.map((piece) => piece.id),
    [savedEntries],
  );
  const waitingForRefresh = Boolean(
    liveSignature && refreshedFor !== refreshKey,
  );

  return (
    <Context.Provider
      value={{
        items,
        saved,
        savedEntries,
        hydrated,
        message,
        refreshing: refreshing || waitingForRefresh,
        refreshError,
        limitError: bagLimitError(items),
        add,
        addMany,
        update,
        remove,
        toggleSaved,
        rememberSavedProducts,
        refreshItems: () => setRefreshRevision((value) => value + 1),
        clear: () => commitItems([]),
        completeOrder,
        rememberOrder,
        notify: setMessage,
      }}
    >
      {children}
      {message && (
        <div className="toast" role="status" aria-live="polite">
          {message}
        </div>
      )}
    </Context.Provider>
  );
}
export function useCart() {
  const context = useContext(Context);
  if (!context) throw new Error("CartProvider required");
  return context;
}
