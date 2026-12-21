"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Settings,
  BookOpen,
  ShieldCheck,
  LogOut,
  RefreshCw,
  Plus,
  X,
  History,
  Loader2,
} from "lucide-react";
import { text } from "@/lib/site";
import type { AdminTab } from "@/lib/admin/admin-view";
import type { Locale } from "@/lib/i18n";
import type {
  ProductInput,
  BrandInput,
  Localized,
} from "@/lib/admin/validation";
import type { CommerceSettings } from "@/lib/commerce/settings";
import { Wordmark } from "./site-shell";
import { AdminPages } from "./admin-pages";
import { AdminEditorial } from "./admin-editorial";
import {
  RamadanLaunchReadiness,
  type RamadanReadiness,
} from "./admin-ramadan-launch";
import ProductImageUpload from "./product-image-upload";
import {
  ProductGiftingFields,
  VariantGiftingFields,
  giftingFromForm,
  variantDetailsFromForm,
} from "./admin-product-gifting";
import type {
  GiftComponent,
  VariantAttributes,
} from "@/lib/product-attributes";
import { VariantAttributes as VariantAttributeList } from "./variant-attributes";

type Product = Omit<ProductInput, "variants"> & {
  id: string;
  revision: string;
  updatedAt: string;
  variants: (ProductInput["variants"][number] & {
    stockReserved?: number;
    availableStock?: number;
  })[];
};
type Order = {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  phone?: string;
  status: string;
  fulfillmentStatus: string;
  reservationStatus?: string;
  paymentReviewReason?: string;
  refundedMinor?: string | number;
  refundPendingMinor?: string | number;
  refundApprovedMinor?: string | number;
  paymentIntentId?: string;
  paymentSessionId?: string;
  reconcileAttempts?: number;
  reconcileAfter?: string;
  reconcileLastError?: string;
  totalMinor: string | number;
  taxMinor?: string | number;
  pricesIncludeTax?: boolean;
  currency: string;
  createdAt: string;
  shippingAddress?: Record<string, string>;
  giftNote?: string;
  items?: {
    id: string;
    productName: Localized;
    variantLabel: Localized;
    quantity: number;
    unitPriceMinor: string | number;
    sku: string;
    attributes?: VariantAttributes;
    components?: GiftComponent[];
  }[];
};
type Page<T> = { items: T[]; total: number; page: number; pageSize: number };
type Audit = {
  id: string;
  action: string;
  actor: string;
  entityType: string;
  entityId: string;
  details: unknown;
  createdAt: string;
};
type Overview = {
  counts: {
    products: number;
    samples: number;
    brands: number;
    orders: number;
    awaitingFulfillment: number;
    paymentReview: number;
    lowStock: number;
  };
  ordersWindowDays: number;
  ramadan: RamadanReadiness;
};
type SettingsData = {
  commerce: CommerceSettings | null;
  revision: string | null;
  readiness: Record<string, boolean>;
};
type Tab = AdminTab;
const emptyText = (): Localized => ({ en: "", ar: "" });
const emptyProduct = (): ProductInput => ({
  slug: "",
  name: emptyText(),
  description: emptyText(),
  story: emptyText(),
  brandId: "",
  category: "fragrance",
  status: "DRAFT",
  image: "",
  gallery: [],
  specs: [],
  notes: [],
  badge: null,
  featured: false,
  isSample: true,
  variants: [
    {
      sku: "",
      label: emptyText(),
      priceMinor: 0,
      stockOnHand: 0,
      active: true,
    },
  ],
});
const emptyBrand = (): BrandInput => ({
  id: "",
  name: emptyText(),
  tagline: emptyText(),
  description: emptyText(),
  image: "",
  wordmark: "",
  active: true,
});
const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(min(240px,100%),1fr))",
  gap: 18,
};
function money(value: string | number, locale: Locale) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "AED",
  }).format(Number(value) / 100);
}
function bilingual(form: FormData, key: string): Localized {
  return {
    en: String(form.get(`${key}.en`) || ""),
    ar: String(form.get(`${key}.ar`) || ""),
  };
}
function minor(value: FormDataEntryValue | null): number {
  const input = String(value ?? "");
  if (!/^\d+(?:\.\d{1,2})?$/.test(input))
    throw new Error("Use an amount with at most two decimal places.");
  const [whole, fraction = ""] = input.split(".");
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}
function readinessLabel(key: string, locale: Locale): string {
  const labels: Record<string, [string, string]> = {
    database: ["Store database", "قاعدة بيانات المتجر"],
    paymentCredentials: ["Payment connection", "اتصال الدفع"],
    checkoutGate: ["Checkout deployment approval", "اعتماد تشغيل الدفع"],
    checkoutAvailable: ["Checkout readiness", "جاهزية الدفع"],
    policiesPublished: [
      "Required customer policies",
      "سياسات العملاء المطلوبة",
    ],
    indexingGate: ["Search indexing", "الفهرسة في محركات البحث"],
    originConfigured: ["Storefront address", "عنوان المتجر"],
    imageStorage: ["Product image storage", "تخزين صور المنتجات"],
  };
  const pair = labels[key];
  return pair ? text(locale, ...pair) : key;
}
function stateLabel(value: string, locale: Locale): string {
  const labels: Record<string, [string, string]> = {
    DRAFT: ["Draft", "مسودة"],
    ACTIVE: ["Active", "نشط"],
    ARCHIVED: ["Archived", "مؤرشف"],
    fragrance: ["Fragrance", "العطور"],
    oud: ["Oud & home", "العود والمنزل"],
    fashion: ["Dress", "الأزياء"],
    jewellery: ["Jewellery", "المجوهرات"],
    gifts: ["Gifting", "الهدايا"],
    pending_payment: ["Awaiting payment", "بانتظار الدفع"],
    paid: ["Paid", "مدفوع"],
    cancelled: ["Cancelled", "ملغى"],
    expired: ["Expired", "منتهي"],
    refunded: ["Refunded", "مسترد"],
    payment_review: ["Payment review", "مراجعة الدفع"],
    unfulfilled: ["Awaiting fulfilment", "بانتظار التنفيذ"],
    processing: ["Processing", "قيد التنفيذ"],
    fulfilled: ["Fulfilled", "تم التنفيذ"],
    cancel: ["Cancel unpaid order", "إلغاء الطلب غير المدفوع"],
    held: ["Held for this order", "محجوز لهذا الطلب"],
    consumed: ["Deducted from inventory", "خُصم من المخزون"],
    released: ["Released", "أُعيد للمخزون المتاح"],
    session_unconfirmed: [
      "Payment session could not be confirmed",
      "تعذّر تأكيد جلسة الدفع",
    ],
    payment_mismatch: [
      "Payment details need reconciliation",
      "تحتاج تفاصيل الدفع إلى المطابقة",
    ],
    late_payment: [
      "Payment arrived after the reservation changed",
      "وصل الدفع بعد تغيير الحجز",
    ],
    refund_mismatch: [
      "Refund details need reconciliation",
      "تحتاج تفاصيل الاسترداد إلى المطابقة",
    ],
    partial_refund: ["Partially refunded", "استرداد جزئي"],
    pending_refund: ["Refund pending", "الاسترداد قيد الانتظار"],
    failed_refund: ["Refund failed", "تعذّر الاسترداد"],
    refund_pending: ["Refund pending", "الاسترداد قيد الانتظار"],
    refund_failed: ["Refund failed", "تعذّر الاسترداد"],
    refund_cancelled: ["Refund cancelled", "أُلغي الاسترداد"],
    charge_dispute: ["Payment disputed", "الدفع محل نزاع"],
  };
  const pair = labels[value];
  return pair ? text(locale, ...pair) : value;
}
function BilingualFields({
  name,
  label,
  value,
  multiline = false,
  required = true,
}: {
  name: string;
  label: string;
  value: Localized;
  multiline?: boolean;
  required?: boolean;
}) {
  return (
    <div style={gridStyle}>
      {(["en", "ar"] as const).map((language) => (
        <label className="field-label" key={language}>
          {label} · {language === "ar" ? "العربية" : "English"}
          {multiline ? (
            <textarea
              name={`${name}.${language}`}
              defaultValue={value[language]}
              dir={language === "ar" ? "rtl" : "ltr"}
              rows={4}
              required={required}
              maxLength={20000}
            />
          ) : (
            <input
              name={`${name}.${language}`}
              defaultValue={value[language]}
              dir={language === "ar" ? "rtl" : "ltr"}
              required={required}
              maxLength={255}
            />
          )}
        </label>
      ))}
    </div>
  );
}
function Pager({
  page,
  total,
  onPage,
  disabled,
  locale,
}: {
  page: number;
  total: number;
  onPage: (page: number) => void;
  disabled: boolean;
  locale: Locale;
}) {
  return (
    <div
      className="admin-panel-body"
      style={{
        display: "flex",
        gap: 16,
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <button
        className="button outline small"
        disabled={disabled || page <= 1}
        onClick={() => onPage(page - 1)}
      >
        {text(locale, "Previous", "السابق")}
      </button>
      <span>
        {text(
          locale,
          `Page ${page} · ${total} records`,
          `الصفحة ${page} · ${total} سجلًا`,
        )}
      </span>
      <button
        className="button outline small"
        disabled={disabled || page * 25 >= total}
        onClick={() => onPage(page + 1)}
      >
        {text(locale, "Next", "التالي")}
      </button>
    </div>
  );
}

export function AdminStudio({
  locale,
  authConfigured,
  databaseConfigured,
  authenticated,
  setupAvailable,
  initialTab = "overview",
  initialSearch = "",
  initialPolicy,
}: {
  locale: Locale;
  authConfigured: boolean;
  databaseConfigured: boolean;
  authenticated: boolean;
  setupAvailable: boolean;
  initialTab?: Tab;
  initialSearch?: string;
  initialPolicy?: import("@/lib/admin/admin-view").PolicyKey;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>(initialTab);
  const [signedIn, setSignedIn] = useState(authenticated);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState(initialSearch);
  const [overview, setOverview] = useState<Overview | null>(null);
  const [productPage, setProductPage] = useState<Page<Product> | null>(null);
  const [orderPage, setOrderPage] = useState<Page<Order> | null>(null);
  const [auditPage, setAuditPage] = useState<Page<Audit> | null>(null);
  const [brands, setBrands] = useState<BrandInput[]>([]);
  const [settings, setSettings] = useState<SettingsData | null>(null);
  const [product, setProduct] = useState<ProductInput | null>(null);
  const [productEditorVersion, setProductEditorVersion] = useState(0);
  const [brand, setBrand] = useState<BrandInput | null>(null);
  const [editingBrand, setEditingBrand] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [setupLinkReady, setSetupLinkReady] = useState(false);
  const setupTokenInput = useRef<HTMLInputElement | null>(null);
  const controller = useRef<AbortController | null>(null);
  const nav: { id: Tab; icon: typeof Package; en: string; ar: string }[] = [
    { id: "overview", icon: LayoutDashboard, en: "Overview", ar: "نظرة عامة" },
    {
      id: "products",
      icon: Package,
      en: "Products & inventory",
      ar: "المنتجات والمخزون",
    },
    { id: "orders", icon: ShoppingBag, en: "Orders", ar: "الطلبات" },
    { id: "brands", icon: Users, en: "Our houses", ar: "العلامات" },
    {
      id: "editorial",
      icon: BookOpen,
      en: "Guides & Ramadan",
      ar: "الأدلة ورمضان",
    },
    {
      id: "content",
      icon: BookOpen,
      en: "Content & languages",
      ar: "المحتوى واللغات",
    },
    {
      id: "settings",
      icon: Settings,
      en: "Store settings",
      ar: "إعدادات المتجر",
    },
    { id: "audit", icon: History, en: "Activity log", ar: "سجل النشاط" },
  ];
  const clearPrivate = useCallback(() => {
    controller.current?.abort();
    setOverview(null);
    setProductPage(null);
    setOrderPage(null);
    setAuditPage(null);
    setBrands([]);
    setSettings(null);
    setProduct(null);
    setBrand(null);
    setOrder(null);
  }, []);
  const api = useCallback(
    async <T,>(path: string, init?: RequestInit): Promise<T> => {
      const response = await fetch(`/api/admin/${path}`, {
        cache: "no-store",
        ...init,
      });
      const body = await response.json();
      if (response.status === 401) {
        clearPrivate();
        setSignedIn(false);
        router.refresh();
        throw new Error(
          text(
            locale,
            "Your session has expired. Sign in again.",
            "انتهت جلستك. سجّل الدخول مجدّدًا.",
          ),
        );
      }
      if (!response.ok)
        throw new Error(
          body.error ||
            text(
              locale,
              "The request could not be completed.",
              "تعذّر إكمال الطلب.",
            ),
        );
      return body as T;
    },
    [clearPrivate, locale, router],
  );
  const load = useCallback(async () => {
    controller.current?.abort();
    const active = new AbortController();
    controller.current = active;
    setLoading(true);
    setError("");
    try {
      const options = { signal: active.signal };
      const params = new URLSearchParams({
        page: String(page),
        pageSize: "25",
        q: search,
      });
      if (tab === "overview") {
        const result = await api<Overview>("overview", options);
        if (!active.signal.aborted) setOverview(result);
      }
      if (tab === "products") {
        const [items, houses] = await Promise.all([
          api<Page<Product>>(`products?${params}`, options),
          api<{ items: BrandInput[] }>("brands", options),
        ]);
        if (!active.signal.aborted) {
          setProductPage(items);
          setBrands(houses.items);
        }
      }
      if (tab === "orders") {
        const result = await api<Page<Order>>(`orders?${params}`, options);
        if (!active.signal.aborted) setOrderPage(result);
      }
      if (tab === "brands") {
        const result = await api<{ items: BrandInput[] }>("brands", options);
        if (!active.signal.aborted) setBrands(result.items);
      }
      if (tab === "settings") {
        const result = await api<SettingsData>("settings", options);
        if (!active.signal.aborted) setSettings(result);
      }
      if (tab === "audit") {
        const result = await api<Page<Audit>>(`audit?${params}`, options);
        if (!active.signal.aborted) setAuditPage(result);
      }
    } catch (cause) {
      if (!active.signal.aborted)
        setError(
          cause instanceof Error ? cause.message : "Unable to load store data.",
        );
    } finally {
      if (controller.current === active) setLoading(false);
    }
  }, [api, page, search, tab]);
  useEffect(() => {
    setSignedIn(authenticated);
    if (!authenticated) clearPrivate();
  }, [authenticated, clearPrivate]);
  useEffect(() => {
    const fragment = window.location.hash;
    if (!fragment.startsWith("#setup=")) return;
    const token = /^#setup=([A-Za-z0-9_-]{32,128})$/.exec(fragment)?.[1];
    // The fragment never goes to the server; remove it from this history entry
    // even if it is invalid or owner setup has already been completed.
    window.history.replaceState(
      window.history.state,
      "",
      window.location.pathname + window.location.search,
    );
    if (setupAvailable && !authConfigured && token && setupTokenInput.current) {
      setupTokenInput.current.value = token;
      setSetupLinkReady(true);
    }
  }, [setupAvailable, authConfigured]);
  useEffect(() => {
    if (signedIn) void load();
    return () => controller.current?.abort();
  }, [signedIn, load]);
  function navigate(next: Tab) {
    setTab(next);
    setPage(1);
    setSearch("");
    setProduct(null);
    setBrand(null);
    setOrder(null);
    setNotice("");
  }
  async function signIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const form = event.currentTarget;
    const values = new FormData(form);
    try {
      const password = String(values.get("password") || "");
      const setup = !authConfigured && setupAvailable;
      if (setup && password !== values.get("confirmPassword"))
        throw new Error(
          text(
            locale,
            "The passwords do not match.",
            "كلمتا المرور غير متطابقتين.",
          ),
        );
      const response = await fetch(`/api/admin/${setup ? "setup" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          setup
            ? { setupToken: values.get("setupToken"), password }
            : { password },
        ),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Unable to sign in.");
      form.reset();
      setSetupLinkReady(false);
      setSignedIn(true);
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to sign in.");
    } finally {
      const input = form.elements.namedItem(
        "password",
      ) as HTMLInputElement | null;
      if (input) input.value = "";
      const confirm = form.elements.namedItem(
        "confirmPassword",
      ) as HTMLInputElement | null;
      if (confirm) confirm.value = "";
      setBusy(false);
    }
  }
  async function logout() {
    setBusy(true);
    clearPrivate();
    try {
      await api("logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      setSignedIn(false);
      router.refresh();
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Sign-out failed. Retry.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function save(path: string, body: unknown, done: () => void) {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await api(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      done();
      setNotice(text(locale, "Saved successfully.", "تمّ الحفظ بنجاح."));
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to save.");
    } finally {
      setBusy(false);
    }
  }
  function saveProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!product) return;
    try {
      const form = new FormData(event.currentTarget);
      const variants = product.variants.map((variant, index) => ({
        ...(variant.id ? { id: variant.id, revision: variant.revision } : {}),
        sku: String(form.get(`v${index}.sku`) || ""),
        label: bilingual(form, `v${index}.label`),
        priceMinor: minor(form.get(`v${index}.price`)),
        stockOnHand: Number(form.get(`v${index}.stock`)),
        active: form.get(`v${index}.active`) === "on",
        ...variantDetailsFromForm(form, index),
      }));
      const badge = bilingual(form, "badge");
      const noteColumns = bilingual(form, "notes");
      const englishNotes = noteColumns.en
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
      const arabicNotes = noteColumns.ar
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
      if (englishNotes.length !== arabicNotes.length) {
        throw new Error(
          text(
            locale,
            "Add the same number of fragrance notes in both languages, one note per line.",
            "أضف العدد نفسه من النوتات العطرية باللغتين، نوتة واحدة في كل سطر.",
          ),
        );
      }
      const specs = product.specs
        .map((_, index) => ({
          label: bilingual(form, `s${index}.label`),
          value: bilingual(form, `s${index}.value`),
        }))
        .filter(
          (item) =>
            item.label.en || item.label.ar || item.value.en || item.value.ar,
        );
      const payload: ProductInput = {
        ...(product.id ? { id: product.id, revision: product.revision } : {}),
        slug: String(form.get("slug")),
        name: bilingual(form, "name"),
        description: bilingual(form, "description"),
        story: bilingual(form, "story"),
        brandId: String(form.get("brandId")),
        category: String(form.get("category")),
        status: String(form.get("status")) as ProductInput["status"],
        image: product.image,
        gallery: product.gallery.map((url) => url.trim()).filter(Boolean),
        specs,
        notes: englishNotes.map((en, index) => ({
          en,
          ar: arabicNotes[index],
        })),
        badge: badge.en || badge.ar ? badge : null,
        featured: form.get("featured") === "on",
        isSample: form.get("isSample") === "on",
        enquiryListing:
          form.get("isSample") === "on" && form.get("enquiryListing") === "on",
        variants,
        gifting: giftingFromForm(form),
      };
      void save("products", payload, () => setProduct(null));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Check the form.");
    }
  }
  function saveBrand(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!brand) return;
    const form = new FormData(event.currentTarget);
    void save(
      "brands",
      {
        id: String(form.get("id")),
        ...(editingBrand ? { revision: brand.revision } : {}),
        name: bilingual(form, "name"),
        tagline: bilingual(form, "tagline"),
        description: bilingual(form, "description"),
        image: brand.image,
        wordmark: String(form.get("wordmark")),
        active: form.get("active") === "on",
      },
      () => setBrand(null),
    );
  }
  function saveSettings(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      const zonesText = String(form.get("zones") || "").trim();
      const zones = zonesText
        ? zonesText.split(/\r?\n/).map((line) => {
            const [country, fee, ...extra] = line.split(",");
            if (extra.length || !fee)
              throw new Error("Use COUNTRY,fee for each delivery zone.");
            return {
              country: country.trim().toUpperCase(),
              feeMinor: minor(fee.trim()),
            };
          })
        : [];
      const body = {
        enabled: form.get("enabled") === "on",
        currency: "AED",
        taxRateBps: minor(form.get("tax")),
        taxShipping: form.get("taxShipping") === "on",
        pricesIncludeTax: form.get("pricesIncludeTax") === "on",
        shippingZones: zones,
        policiesApproved: form.get("policiesApproved") === "on",
      };
      if (
        !window.confirm(
          text(
            locale,
            "Save these delivery and tax settings for new orders?",
            "حفظ إعدادات التوصيل والضريبة للطلبات الجديدة؟",
          ),
        )
      )
        return;
      void save(
        "settings",
        { settings: body, expectedRevision: settings?.revision ?? null },
        () => undefined,
      );
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Check settings.");
    }
  }
  async function openOrder(id: string) {
    setBusy(true);
    try {
      const result = await api<{ order: Order }>(
        `orders?id=${encodeURIComponent(id)}`,
      );
      setOrder(result.order);
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Unable to load order.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function refreshView() {
    if (brand && editingBrand) {
      if (
        !window.confirm(
          text(
            locale,
            "Reload this house and discard unsaved changes?",
            "إعادة تحميل العلامة والتخلّي عن التغييرات غير المحفوظة؟",
          ),
        )
      )
        return;
      setBusy(true);
      setError("");
      try {
        const result = await api<{ items: BrandInput[] }>("brands");
        const refreshed = result.items.find((item) => item.id === brand.id);
        if (!refreshed)
          throw new Error(
            text(
              locale,
              "This house was not found.",
              "لم يتم العثور على هذه العلامة.",
            ),
          );
        setBrands(result.items);
        setBrand(refreshed);
      } catch (cause) {
        setError(
          cause instanceof Error ? cause.message : "Unable to reload house.",
        );
      } finally {
        setBusy(false);
      }
      return;
    }
    if (!product?.id) {
      if (order) await openOrder(order.id);
      else await load();
      return;
    }
    if (
      !window.confirm(
        text(
          locale,
          "Reload this product and discard unsaved changes?",
          "إعادة تحميل المنتج والتخلّي عن التغييرات غير المحفوظة؟",
        ),
      )
    )
      return;
    setBusy(true);
    setError("");
    try {
      const refreshed = await api<{ product: Product }>(
        `products?id=${encodeURIComponent(product.id)}`,
      );
      setProduct(refreshed.product);
      setProductEditorVersion((version) => version + 1);
      await load();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : text(
              locale,
              "Unable to reload the product.",
              "تعذّرت إعادة تحميل المنتج.",
            ),
      );
    } finally {
      setBusy(false);
    }
  }
  function orderAction(action: "processing" | "fulfilled" | "cancel") {
    if (
      !order ||
      !window.confirm(
        text(
          locale,
          `Confirm ${stateLabel(action, locale)} for ${order.orderNumber}?`,
          `تأكيد ${stateLabel(action, locale)} للطلب ${order.orderNumber}؟`,
        ),
      )
    )
      return;
    void save("orders", { orderId: order.id, action }, () => setOrder(null));
  }
  async function reviewOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!order || busy) return;
    const currentId = order.id;
    const form = new FormData(event.currentTarget);
    const paymentSessionId = String(form.get("paymentSessionId") || "").trim();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await api("orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: currentId,
          action: "review_payment",
          review: {
            note: String(form.get("reviewNote") || "").trim(),
            ...(paymentSessionId ? { paymentSessionId } : {}),
            approvePartialRefund: form.get("approvePartialRefund") === "on",
          },
        }),
      });
      const updated = await api<{ order: Order }>(
        `orders?id=${encodeURIComponent(currentId)}`,
      );
      setOrder(updated.order);
      setNotice(
        text(
          locale,
          "Payment account checked. Review the updated order status below.",
          "تمّ التحقّق من حساب الدفع. راجع حالة الطلب المحدّثة أدناه.",
        ),
      );
      await load();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Unable to verify payment. The order remains protected.",
      );
    } finally {
      setBusy(false);
    }
  }
  const activeNav = nav.find((item) => item.id === tab)!;
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link href={`/${locale}`}>
          <Wordmark />
        </Link>
        <div className="studio-label">COMMERCE STUDIO</div>
        <nav>
          {nav.map((item) => (
            <button
              key={item.id}
              className={tab === item.id ? "active" : ""}
              disabled={busy}
              onClick={() => navigate(item.id)}
            >
              <item.icon />
              {text(locale, item.en, item.ar)}
            </button>
          ))}
        </nav>
        <Link className="admin-exit" href={`/${locale}`}>
          {text(locale, "View storefront", "شاهد المتجر")}
        </Link>
      </aside>
      <div className="admin-main">
        <div className="admin-topbar">
          <div>
            <h1>{text(locale, activeNav.en, activeNav.ar)}</h1>
            <p>
              {text(
                locale,
                "Arabian SouQ · Your store, in one place.",
                "السوق العربي · متجرك في مكان واحد.",
              )}
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span className="admin-status">
              {text(locale, "Owner studio", "لوحة المالك")}
            </span>
            {signedIn && (
              <>
                <button
                  className="icon-button"
                  onClick={() => void refreshView()}
                  disabled={busy || loading}
                  aria-label={text(locale, "Refresh data", "تحديث البيانات")}
                >
                  <RefreshCw size={18} />
                </button>
                <button
                  className="icon-button"
                  onClick={logout}
                  disabled={busy}
                  aria-label={text(locale, "Sign out", "تسجيل الخروج")}
                >
                  <LogOut size={18} />
                </button>
              </>
            )}
          </div>
        </div>
        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}
        {notice && (
          <p className="bag-status" role="status">
            {notice}
          </p>
        )}
        {loading && (
          <p className="bag-status" role="status">
            <Loader2 size={16} />{" "}
            {text(locale, "Loading store data…", "جارٍ تحميل بيانات المتجر…")}
          </p>
        )}
        {!signedIn ? (
          <form className="admin-login" onSubmit={signIn}>
            <ShieldCheck size={32} />
            <h2>
              {text(
                locale,
                setupAvailable && !authConfigured
                  ? "Set up your owner access."
                  : "Welcome to your studio.",
                setupAvailable && !authConfigured
                  ? "أنشئ دخول المالك."
                  : "مرحبًا بك في الإدارة.",
              )}
            </h2>
            {authConfigured || setupAvailable ? (
              <>
                <p>
                  {text(
                    locale,
                    setupAvailable && !authConfigured
                      ? "Use your private setup token and choose a strong owner password. The token works once."
                      : "Sign in to manage your products, orders, brands and store settings.",
                    setupAvailable && !authConfigured
                      ? "استخدم رمز الإعداد الخاص واختر كلمة مرور قوية. يُستخدم الرمز مرّة واحدة."
                      : "سجّل الدخول لإدارة المنتجات والطلبات والعلامات وإعدادات المتجر.",
                  )}
                </p>
                {setupAvailable && !authConfigured && (
                  <label className="field-label">
                    {text(locale, "Private setup token", "رمز الإعداد الخاص")}
                    <input
                      ref={setupTokenInput}
                      name="setupToken"
                      type="password"
                      autoComplete="off"
                      required
                      minLength={32}
                      maxLength={512}
                    />
                    {setupLinkReady && (
                      <small role="status">
                        {text(
                          locale,
                          "Your private setup link has filled this field. Choose your owner password below.",
                          "ملأ رابط الإعداد الخاص هذا الحقل. اختر كلمة مرور المالك أدناه.",
                        )}
                      </small>
                    )}
                  </label>
                )}
                <label className="field-label">
                  {text(locale, "Owner password", "كلمة مرور المالك")}
                  <input
                    name="password"
                    type="password"
                    autoComplete={
                      setupAvailable && !authConfigured
                        ? "new-password"
                        : "current-password"
                    }
                    required
                    minLength={setupAvailable && !authConfigured ? 14 : 1}
                    maxLength={256}
                  />
                </label>
                {setupAvailable && !authConfigured && (
                  <label className="field-label">
                    {text(locale, "Confirm password", "تأكيد كلمة المرور")}
                    <input
                      name="confirmPassword"
                      type="password"
                      autoComplete="new-password"
                      required
                      minLength={14}
                      maxLength={256}
                    />
                  </label>
                )}
                <button className="button dark" disabled={busy}>
                  {busy ? <Loader2 size={16} /> : null}
                  {text(
                    locale,
                    setupAvailable && !authConfigured
                      ? "Create owner access"
                      : "Sign in securely",
                    setupAvailable && !authConfigured
                      ? "إنشاء دخول المالك"
                      : "تسجيل دخول آمن",
                  )}
                </button>
              </>
            ) : (
              <p>
                {text(
                  locale,
                  databaseConfigured
                    ? "Owner access is awaiting secure configuration. No private store data is displayed."
                    : "The store database and secure owner access need to be connected before administration can open.",
                  databaseConfigured
                    ? "دخول المالك بانتظار الإعداد الآمن. لا تُعرض بيانات المتجر الخاصة."
                    : "يجب ربط قاعدة البيانات والدخول الآمن للمالك قبل فتح الإدارة.",
                )}
              </p>
            )}
          </form>
        ) : (
          <>
            {tab === "overview" && (
              <>
                <div className="admin-metrics">
                  {[
                    {
                      key: "products",
                      en: "Real products",
                      ar: "المنتجات الفعلية",
                    },
                    {
                      key: "brands",
                      en: "Active houses",
                      ar: "العلامات النشطة",
                    },
                    {
                      key: "orders",
                      en: "Orders · 60 days",
                      ar: "الطلبات · ٦٠ يومًا",
                    },
                    {
                      key: "awaitingFulfillment",
                      en: "Awaiting fulfilment",
                      ar: "بانتظار التنفيذ",
                    },
                    {
                      key: "lowStock",
                      en: "Low-stock options",
                      ar: "خيارات منخفضة المخزون",
                    },
                    {
                      key: "paymentReview",
                      en: "Payments to review",
                      ar: "مدفوعات للمراجعة",
                    },
                  ].map((metric) => (
                    <div className="metric" key={metric.key}>
                      <span className="metric-label">
                        {text(locale, metric.en, metric.ar)}
                      </span>
                      <strong>
                        {overview
                          ? overview.counts[
                              metric.key as keyof Overview["counts"]
                            ]
                          : "—"}
                      </strong>
                    </div>
                  ))}
                </div>
                <div className="admin-panel">
                  <div className="admin-panel-body">
                    <h2>
                      {text(locale, "Your daily operations", "عملياتك اليومية")}
                    </h2>
                    <p>
                      {text(
                        locale,
                        "Product and inventory changes are recorded in the activity log. Fulfilment is available only for verified paid orders.",
                        "تُسجّل تغييرات المنتجات والمخزون في سجل النشاط. التنفيذ متاح للطلبات المدفوعة المؤكّدة فقط.",
                      )}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        gap: 12,
                        flexWrap: "wrap",
                        marginTop: 18,
                      }}
                    >
                      <button
                        className="button dark"
                        onClick={() => navigate("products")}
                      >
                        {text(locale, "Manage products", "إدارة المنتجات")}
                      </button>
                      <Link
                        className="button outline"
                        href={`/${locale}/admin/inventory`}
                      >
                        {text(locale, "Count inventory", "جرد المخزون")}
                      </Link>
                      <button
                        className="button outline"
                        onClick={() => navigate("orders")}
                      >
                        {text(locale, "View orders", "عرض الطلبات")}
                      </button>
                      <button
                        className="button outline"
                        onClick={() => navigate("settings")}
                      >
                        {text(
                          locale,
                          "Review launch settings",
                          "مراجعة إعدادات الإطلاق",
                        )}
                      </button>
                      <Link
                        className="button outline"
                        href={`/${locale}/admin/analytics`}
                      >
                        {text(locale, "Store analytics", "تحليلات المتجر")}
                      </Link>
                      <Link
                        className="button outline"
                        href={`/${locale}/admin/gift-enquiries`}
                      >
                        {text(
                          locale,
                          "Product & gift enquiries",
                          "استفسارات المنتجات والهدايا",
                        )}
                      </Link>
                      <Link
                        className="button outline"
                        href={`/${locale}/admin/seo`}
                      >
                        {text(
                          locale,
                          "Search & product readiness",
                          "جاهزية البحث والمنتجات",
                        )}
                      </Link>
                    </div>
                    {overview && overview.counts.samples > 0 && (
                      <p className="preview-note">
                        {text(
                          locale,
                          `${overview.counts.samples} sample products remain labelled for review and cannot be purchased.`,
                          `${overview.counts.samples} منتجات تجريبية للمراجعة لا يمكن شراؤها.`,
                        )}
                      </p>
                    )}
                  </div>
                </div>
                {overview?.ramadan && (
                  <RamadanLaunchReadiness
                    locale={locale}
                    data={overview.ramadan}
                    onProducts={() => navigate("products")}
                    onPolicies={() => navigate("content")}
                    onSettings={() => navigate("settings")}
                  />
                )}
              </>
            )}
            {(tab === "products" || tab === "orders") && (
              <form
                className="admin-panel-body"
                onSubmit={(event) => {
                  event.preventDefault();
                  setPage(1);
                  setSearch(
                    String(new FormData(event.currentTarget).get("q") || ""),
                  );
                }}
                style={{ display: "flex", gap: 10, flexWrap: "wrap" }}
              >
                <input
                  name="q"
                  defaultValue={search}
                  key={tab + ":" + search}
                  placeholder={text(
                    locale,
                    tab === "products"
                      ? "Search name or product handle"
                      : "Search order number or email",
                    tab === "products"
                      ? "ابحث بالاسم أو معرّف المنتج"
                      : "ابحث برقم الطلب أو البريد",
                  )}
                  aria-label={text(
                    locale,
                    "Search records",
                    "البحث في السجلات",
                  )}
                  maxLength={100}
                />
                <button className="button outline small" disabled={busy}>
                  {text(locale, "Search", "بحث")}
                </button>
              </form>
            )}
            {tab === "products" && !product && (
              <div className="admin-panel">
                <div className="admin-panel-heading">
                  <h2>
                    {text(locale, "Products & variants", "المنتجات والخيارات")}
                  </h2>
                  <button
                    className="button dark small"
                    disabled={loading}
                    onClick={() => setProduct(emptyProduct())}
                  >
                    <Plus size={15} />
                    {text(locale, "Add product", "إضافة منتج")}
                  </button>
                </div>
                <div className="table-scroll">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>{text(locale, "Product", "المنتج")}</th>
                        <th>{text(locale, "Status", "الحالة")}</th>
                        <th>
                          {text(
                            locale,
                            "Available per option",
                            "المتاح لكل خيار",
                          )}
                        </th>
                        <th>{text(locale, "Action", "الإجراء")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {productPage?.items.map((item) => (
                        <tr key={item.id}>
                          <td>
                            {item.name[locale]}
                            {item.isSample && (
                              <small>
                                {" "}
                                · {text(locale, "Sample", "تجريبي")}
                              </small>
                            )}
                          </td>
                          <td>{stateLabel(item.status, locale)}</td>
                          <td>
                            {item.variants
                              .filter((variant) => variant.active)
                              .map((variant) => (
                                <div key={variant.id || variant.sku}>
                                  {variant.label[locale]}:{" "}
                                  {variant.availableStock ??
                                    variant.stockOnHand -
                                      (variant.stockReserved ?? 0)}
                                </div>
                              ))}
                          </td>
                          <td>
                            <button
                              className="text-link"
                              onClick={() => setProduct(item)}
                            >
                              {text(locale, "Edit", "تعديل")}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {productPage?.items.length === 0 && (
                    <p className="admin-panel-body">
                      {text(
                        locale,
                        "No matching products. Add your first approved product.",
                        "لا توجد منتجات مطابقة. أضف منتجك المعتمد الأول.",
                      )}
                    </p>
                  )}
                </div>
                <Pager
                  page={page}
                  total={productPage?.total ?? 0}
                  onPage={setPage}
                  disabled={loading}
                  locale={locale}
                />
              </div>
            )}
            {tab === "products" && product && (
              <div className="admin-panel">
                <div className="admin-panel-heading">
                  <h2>
                    {text(
                      locale,
                      product.id ? "Edit product" : "Create product",
                      product.id ? "تعديل المنتج" : "إنشاء منتج",
                    )}
                  </h2>
                  <button
                    className="icon-button"
                    onClick={() => setProduct(null)}
                    aria-label={text(locale, "Close editor", "إغلاق المحرّر")}
                  >
                    <X size={20} />
                  </button>
                </div>
                <form
                  className="admin-panel-body"
                  key={
                    product.id
                      ? `${product.id}:${product.revision}:${productEditorVersion}`
                      : "new"
                  }
                  onSubmit={saveProduct}
                  style={{ display: "grid", gap: 20 }}
                >
                  <BilingualFields
                    name="name"
                    label={text(locale, "Product name", "اسم المنتج")}
                    value={product.name}
                  />
                  <BilingualFields
                    name="description"
                    label={text(locale, "Description", "الوصف")}
                    value={product.description}
                    multiline
                  />
                  <BilingualFields
                    name="story"
                    label={text(locale, "Story", "الحكاية")}
                    value={product.story}
                    multiline
                    required={false}
                  />
                  <div style={gridStyle}>
                    <label className="field-label">
                      {text(locale, "URL handle", "معرّف الرابط")}
                      <input
                        name="slug"
                        defaultValue={product.slug}
                        required
                        pattern="[a-z0-9]+(-[a-z0-9]+)*"
                        readOnly={Boolean(product.id)}
                        maxLength={100}
                      />
                    </label>
                    <label className="field-label">
                      {text(locale, "House", "العلامة")}
                      <select
                        name="brandId"
                        defaultValue={product.brandId}
                        required
                      >
                        <option value="">
                          {text(locale, "Choose a house", "اختر علامة")}
                        </option>
                        {brands.map((house) => (
                          <option value={house.id} key={house.id}>
                            {house.name[locale]}
                            {house.active
                              ? ""
                              : text(locale, " (inactive)", " (غير نشط)")}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="field-label">
                      {text(locale, "Collection", "المجموعة")}
                      <select name="category" defaultValue={product.category}>
                        {[
                          "fragrance",
                          "oud",
                          "fashion",
                          "jewellery",
                          "gifts",
                        ].map((value) => (
                          <option key={value} value={value}>
                            {stateLabel(value, locale)}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="field-label">
                      {text(locale, "Status", "الحالة")}
                      <select name="status" defaultValue={product.status}>
                        <option value="DRAFT">
                          {stateLabel("DRAFT", locale)}
                        </option>
                        <option value="ACTIVE">
                          {stateLabel("ACTIVE", locale)}
                        </option>
                        <option value="ARCHIVED">
                          {stateLabel("ARCHIVED", locale)}
                        </option>
                      </select>
                    </label>
                  </div>
                  <label className="field-label">
                    {text(locale, "Product image", "صورة المنتج")}
                    <input
                      value={product.image}
                      onChange={(event) =>
                        setProduct({ ...product, image: event.target.value })
                      }
                      required
                      placeholder="/images/product.webp"
                    />
                  </label>
                  <ProductImageUpload
                    locale={locale}
                    onUploaded={(url) =>
                      setProduct((current) =>
                        current ? { ...current, image: url } : null,
                      )
                    }
                  />
                  <details>
                    <summary>
                      {text(
                        locale,
                        "Gallery and product details",
                        "معرض الصور وتفاصيل المنتج",
                      )}
                    </summary>
                    <div style={{ display: "grid", gap: 20, paddingTop: 18 }}>
                      <label className="field-label">
                        {text(
                          locale,
                          "Gallery images · one approved image URL per line, up to 12",
                          "صور المعرض · رابط صورة معتمد في كل سطر، حتى ١٢ صورة",
                        )}
                        <textarea
                          rows={3}
                          value={product.gallery.join("\n")}
                          onChange={(event) =>
                            setProduct({
                              ...product,
                              gallery: event.target.value.split(/\r?\n/),
                            })
                          }
                        />
                      </label>
                      {product.gallery.filter(Boolean).length < 12 && (
                        <ProductImageUpload
                          locale={locale}
                          onUploaded={(url) =>
                            setProduct((current) =>
                              current
                                ? {
                                    ...current,
                                    gallery: [
                                      ...current.gallery.filter(Boolean),
                                      url,
                                    ],
                                  }
                                : null,
                            )
                          }
                        />
                      )}
                      <BilingualFields
                        name="badge"
                        label={text(
                          locale,
                          "Product badge · optional",
                          "شارة المنتج · اختياري",
                        )}
                        value={product.badge ?? emptyText()}
                        required={false}
                      />
                      <BilingualFields
                        name="notes"
                        label={text(
                          locale,
                          "Fragrance notes · one note per line in matching order",
                          "النوتات العطرية · نوتة في كل سطر بالترتيب نفسه",
                        )}
                        value={{
                          en: product.notes.map((note) => note.en).join("\n"),
                          ar: product.notes.map((note) => note.ar).join("\n"),
                        }}
                        required={false}
                        multiline
                      />
                      <h3>{text(locale, "Specifications", "المواصفات")}</h3>
                      <p className="bag-status">
                        {text(
                          locale,
                          "Add each detail in both languages. Clear all four fields to remove a specification.",
                          "أضف كل تفصيل باللغتين. امسح الحقول الأربعة لحذف المواصفة.",
                        )}
                      </p>
                      {product.specs.map((spec, index) => (
                        <fieldset
                          key={index}
                          style={{
                            border: "1px solid var(--line)",
                            padding: 18,
                            minWidth: 0,
                          }}
                        >
                          <legend>
                            {text(
                              locale,
                              `Detail ${index + 1}`,
                              `التفصيل ${index + 1}`,
                            )}
                          </legend>
                          <BilingualFields
                            name={`s${index}.label`}
                            label={text(locale, "Attribute", "الخاصية")}
                            value={spec.label}
                            required={false}
                          />
                          <BilingualFields
                            name={`s${index}.value`}
                            label={text(locale, "Value", "القيمة")}
                            value={spec.value}
                            required={false}
                          />
                        </fieldset>
                      ))}
                      <button
                        type="button"
                        className="button outline"
                        disabled={product.specs.length >= 30}
                        onClick={() =>
                          setProduct({
                            ...product,
                            specs: [
                              ...product.specs,
                              { label: emptyText(), value: emptyText() },
                            ],
                          })
                        }
                      >
                        {text(locale, "Add specification", "إضافة مواصفة")}
                      </button>
                    </div>
                  </details>
                  <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                    <label>
                      <input
                        type="checkbox"
                        name="featured"
                        defaultChecked={product.featured}
                      />{" "}
                      {text(
                        locale,
                        "Featured in the storefront",
                        "مميّز في المتجر",
                      )}
                    </label>
                    <label>
                      <input
                        type="checkbox"
                        name="enquiryListing"
                        defaultChecked={product.enquiryListing}
                      />{" "}
                      {text(
                        locale,
                        "List this active sample with indicative prices for enquiries",
                        "عرض النموذج النشط بسعر استرشادي للاستفسارات",
                      )}
                    </label>
                    <label>
                      <input
                        type="checkbox"
                        name="isSample"
                        defaultChecked={product.isSample}
                      />{" "}
                      {text(
                        locale,
                        "Sample only · cannot be purchased",
                        "تجريبي فقط · لا يمكن شراؤه",
                      )}
                    </label>
                  </div>
                  <h3>
                    {text(
                      locale,
                      "Variants, prices and inventory",
                      "الخيارات والأسعار والمخزون",
                    )}
                  </h3>
                  <ProductGiftingFields product={product} locale={locale} />
                  <p className="bag-status">
                    {text(
                      locale,
                      "Prices are in AED and follow the tax-inclusive or tax-exclusive mode selected in Store settings. Changing that mode does not convert stored prices. Stock on hand includes reserved units. Existing options are deactivated instead of deleted, preserving order history.",
                      "الأسعار بالدرهم وتتبع وضع شمول الضريبة المحدّد في إعدادات المتجر. لا يؤدي تغيير الوضع إلى تحويل الأسعار المحفوظة. يشمل المخزون الوحدات المحجوزة. تُعطّل الخيارات السابقة بدل حذفها للحفاظ على سجل الطلبات.",
                    )}
                  </p>
                  {product.variants.map((variant, index) => (
                    <fieldset
                      key={variant.id ?? index}
                      style={{
                        border: "1px solid var(--line)",
                        padding: 18,
                        minWidth: 0,
                      }}
                    >
                      <legend>
                        {text(
                          locale,
                          `Option ${index + 1}`,
                          `الخيار ${index + 1}`,
                        )}
                      </legend>
                      <BilingualFields
                        name={`v${index}.label`}
                        label={text(locale, "Option label", "اسم الخيار")}
                        value={variant.label}
                      />
                      <div style={gridStyle}>
                        <label className="field-label">
                          SKU
                          <input
                            name={`v${index}.sku`}
                            defaultValue={variant.sku}
                            required
                            maxLength={80}
                          />
                        </label>
                        <label className="field-label">
                          {text(locale, "Price · AED", "السعر · درهم")}
                          <input
                            name={`v${index}.price`}
                            type="number"
                            min="0"
                            max="1000000"
                            step="0.01"
                            defaultValue={(variant.priceMinor / 100).toFixed(2)}
                            required
                          />
                        </label>
                        <label className="field-label">
                          {text(locale, "Stock on hand", "المخزون الفعلي")}
                          <input
                            name={`v${index}.stock`}
                            type="number"
                            min="0"
                            max="1000000"
                            step="1"
                            defaultValue={variant.stockOnHand}
                            required
                          />
                        </label>
                      </div>
                      <label>
                        <input
                          name={`v${index}.active`}
                          type="checkbox"
                          defaultChecked={variant.active}
                        />{" "}
                        {text(locale, "Option active", "الخيار نشط")}
                      </label>
                      {"stockReserved" in variant && (
                        <p>
                          {text(
                            locale,
                            `Reserved: ${variant.stockReserved}`,
                            `المحجوز: ${variant.stockReserved}`,
                          )}
                        </p>
                      )}
                      <VariantGiftingFields
                        variant={variant}
                        index={index}
                        locale={locale}
                      />
                    </fieldset>
                  ))}
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className="button outline"
                      disabled={product.variants.length >= 50}
                      onClick={() =>
                        setProduct({
                          ...product,
                          variants: [
                            ...product.variants,
                            {
                              sku: "",
                              label: emptyText(),
                              priceMinor: 0,
                              stockOnHand: 0,
                              active: true,
                            },
                          ],
                        })
                      }
                    >
                      {text(locale, "Add option", "إضافة خيار")}
                    </button>
                    <button className="button dark" disabled={busy}>
                      {text(locale, "Save product", "حفظ المنتج")}
                    </button>
                  </div>
                </form>
              </div>
            )}
            {tab === "brands" && !brand && (
              <div className="admin-panel">
                <div className="admin-panel-heading">
                  <h2>{text(locale, "Your houses", "علاماتك")}</h2>
                  <button
                    className="button dark small"
                    onClick={() => {
                      setEditingBrand(false);
                      setBrand(emptyBrand());
                    }}
                  >
                    <Plus size={15} />
                    {text(locale, "Add house", "إضافة علامة")}
                  </button>
                </div>
                <div className="admin-panel-body">
                  {brands.map((item) => (
                    <div className="admin-brand" key={item.id}>
                      <div>
                        <strong>{item.name[locale]}</strong>
                        <p>{item.tagline[locale]}</p>
                        <small>
                          {item.active
                            ? text(locale, "Active", "نشطة")
                            : text(locale, "Inactive", "غير نشطة")}
                        </small>
                      </div>
                      <button
                        className="text-link"
                        onClick={() => {
                          setEditingBrand(true);
                          setBrand(item);
                        }}
                      >
                        {text(locale, "Edit", "تعديل")}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {tab === "brands" && brand && (
              <div className="admin-panel">
                <div className="admin-panel-heading">
                  <h2>{text(locale, "House details", "تفاصيل العلامة")}</h2>
                  <button
                    className="icon-button"
                    onClick={() => setBrand(null)}
                    aria-label={text(locale, "Close editor", "إغلاق المحرّر")}
                  >
                    <X />
                  </button>
                </div>
                <form
                  className="admin-panel-body"
                  key={
                    editingBrand ? `${brand.id}:${brand.revision}` : "new-brand"
                  }
                  onSubmit={saveBrand}
                  style={{ display: "grid", gap: 20 }}
                >
                  <div style={gridStyle}>
                    <label className="field-label">
                      {text(locale, "House handle", "معرّف العلامة")}
                      <input
                        name="id"
                        defaultValue={brand.id}
                        readOnly={editingBrand}
                        required
                        pattern="[a-z0-9]+(-[a-z0-9]+)*"
                      />
                    </label>
                    <label className="field-label">
                      {text(locale, "Wordmark", "الاسم المميّز")}
                      <input
                        name="wordmark"
                        defaultValue={brand.wordmark}
                        required
                      />
                    </label>
                  </div>
                  <BilingualFields
                    name="name"
                    label={text(locale, "Name", "الاسم")}
                    value={brand.name}
                  />
                  <BilingualFields
                    name="tagline"
                    label={text(locale, "Tagline", "العبارة التعريفية")}
                    value={brand.tagline}
                  />
                  <BilingualFields
                    name="description"
                    label={text(locale, "Description", "الوصف")}
                    value={brand.description}
                    multiline
                  />
                  <label className="field-label">
                    {text(locale, "House image", "صورة العلامة")}
                    <input
                      value={brand.image}
                      onChange={(event) =>
                        setBrand({ ...brand, image: event.target.value })
                      }
                      required
                    />
                  </label>
                  <ProductImageUpload
                    locale={locale}
                    onUploaded={(url) =>
                      setBrand((current) =>
                        current ? { ...current, image: url } : null,
                      )
                    }
                  />
                  <label>
                    <input
                      name="active"
                      type="checkbox"
                      defaultChecked={brand.active}
                    />{" "}
                    {text(locale, "House active", "العلامة نشطة")}
                  </label>
                  <p className="bag-status">
                    {text(
                      locale,
                      "Archive or move active products before deactivating their house.",
                      "أرشف المنتجات النشطة أو انقلها قبل تعطيل علامتها.",
                    )}
                  </p>
                  <button className="button dark" disabled={busy}>
                    {text(locale, "Save house", "حفظ العلامة")}
                  </button>
                </form>
              </div>
            )}
            {tab === "orders" && !order && (
              <div className="admin-panel">
                <div className="admin-panel-heading">
                  <h2>{text(locale, "Customer orders", "طلبات العملاء")}</h2>
                </div>
                <div className="table-scroll">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>{text(locale, "Order", "الطلب")}</th>
                        <th>{text(locale, "Payment", "الدفع")}</th>
                        <th>{text(locale, "Fulfilment", "التنفيذ")}</th>
                        <th>{text(locale, "Total", "الإجمالي")}</th>
                        <th>{text(locale, "Action", "الإجراء")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orderPage?.items.map((item) => (
                        <tr key={item.id}>
                          <td>
                            {item.orderNumber}
                            <br />
                            <small>
                              {new Date(item.createdAt).toLocaleDateString(
                                locale,
                              )}
                            </small>
                          </td>
                          <td>{stateLabel(item.status, locale)}</td>
                          <td>{stateLabel(item.fulfillmentStatus, locale)}</td>
                          <td>{money(item.totalMinor, locale)}</td>
                          <td>
                            <button
                              className="text-link"
                              disabled={busy}
                              onClick={() => void openOrder(item.id)}
                            >
                              {text(locale, "Open order", "افتح الطلب")}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {orderPage?.items.length === 0 && (
                    <p className="admin-panel-body">
                      {text(
                        locale,
                        "No matching orders. Actual orders will appear after customers complete checkout.",
                        "لا توجد طلبات مطابقة. ستظهر الطلبات الفعلية بعد إتمام العملاء للدفع.",
                      )}
                    </p>
                  )}
                </div>
                <Pager
                  page={page}
                  total={orderPage?.total ?? 0}
                  onPage={setPage}
                  disabled={loading}
                  locale={locale}
                />
              </div>
            )}
            {tab === "orders" && order && (
              <div className="admin-panel">
                <div className="admin-panel-heading">
                  <h2>{order.orderNumber}</h2>
                  <button
                    className="icon-button"
                    onClick={() => setOrder(null)}
                    aria-label={text(locale, "Close order", "إغلاق الطلب")}
                  >
                    <X />
                  </button>
                </div>
                <div className="admin-panel-body">
                  <div style={gridStyle}>
                    <div>
                      <h3>{text(locale, "Customer", "العميل")}</h3>
                      <p>
                        {order.customerName}
                        <br />
                        {order.email}
                        <br />
                        {order.phone}
                      </p>
                    </div>
                    <div>
                      <h3>
                        {text(locale, "Delivery address", "عنوان التوصيل")}
                      </h3>
                      {order.shippingAddress &&
                        Object.entries(order.shippingAddress).map(
                          ([key, value]) => (
                            <p key={key}>
                              {key}: {value}
                            </p>
                          ),
                        )}
                    </div>
                    <div>
                      <h3>{text(locale, "Order status", "حالة الطلب")}</h3>
                      <p>
                        {stateLabel(order.status, locale)} ·{" "}
                        {stateLabel(order.fulfillmentStatus, locale)}
                      </p>
                      <strong>{money(order.totalMinor, locale)}</strong>
                      {order.taxMinor !== undefined && (
                        <p>
                          {order.pricesIncludeTax
                            ? text(
                                locale,
                                "VAT included",
                                "ضريبة القيمة المضافة المشمولة",
                              )
                            : text(locale, "Tax", "الضريبة")}
                          : {money(order.taxMinor, locale)}
                        </p>
                      )}
                      {Number(order.refundedMinor ?? 0) > 0 && (
                        <p>
                          {text(
                            locale,
                            "Verified refunded amount",
                            "المبلغ المسترد المؤكّد",
                          )}
                          : {money(order.refundedMinor!, locale)}
                        </p>
                      )}
                      {Number(order.refundPendingMinor ?? 0) > 0 && (
                        <p>
                          {text(
                            locale,
                            "Refund awaiting confirmation",
                            "استرداد بانتظار التأكيد",
                          )}
                          : {money(order.refundPendingMinor!, locale)}
                        </p>
                      )}
                      {order.paymentIntentId &&
                        /^pi_[A-Za-z0-9]+$/.test(order.paymentIntentId) && (
                          <p>
                            <a
                              href={`https://dashboard.stripe.com/payments/${order.paymentIntentId}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-link"
                            >
                              {text(
                                locale,
                                "Open payment in Stripe",
                                "فتح الدفعة في Stripe",
                              )}
                            </a>
                          </p>
                        )}
                      {order.status === "payment_review" && (
                        <div role="status" className="admin-notice">
                          <p>
                            {text(
                              locale,
                              "Payment requires review before this order can move forward.",
                              "يحتاج الدفع إلى المراجعة قبل متابعة هذا الطلب.",
                            )}
                          </p>
                          <p>
                            {text(locale, "Reason", "السبب")}:{" "}
                            {order.paymentReviewReason
                              ? stateLabel(order.paymentReviewReason, locale)
                              : text(
                                  locale,
                                  "Awaiting payment reconciliation",
                                  "بانتظار مطابقة المدفوعات",
                                )}
                          </p>
                          <p>
                            {text(
                              locale,
                              "Inventory reservation",
                              "حجز المخزون",
                            )}
                            :{" "}
                            {order.reservationStatus
                              ? stateLabel(order.reservationStatus, locale)
                              : "—"}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  {order.giftNote && (
                    <p
                      style={{
                        whiteSpace: "pre-wrap",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {text(locale, "Gift note", "رسالة الهدية")}:{" "}
                      {order.giftNote}
                    </p>
                  )}
                  {["payment_review", "pending_payment", "paid"].includes(
                    order.status,
                  ) && (
                    <form
                      onSubmit={reviewOrder}
                      style={{ display: "grid", gap: 12, marginBlock: 24 }}
                    >
                      <h3>
                        {text(
                          locale,
                          "Verify payment and recover this order",
                          "تحقّق من الدفع واستعد الطلب",
                        )}
                      </h3>
                      <p>
                        {text(
                          locale,
                          "This checks the payment account before changing order or stock status. It cannot mark an unverified payment as paid or release an uncertain reservation.",
                          "يُفحص حساب الدفع قبل تغيير حالة الطلب أو المخزون. لا يمكن اعتماد دفعة غير مؤكّدة أو تحرير حجز غير محسوم.",
                        )}
                      </p>
                      {!order.paymentSessionId && (
                        <label className="field-label">
                          {text(
                            locale,
                            "Existing checkout session ID from the payment account",
                            "معرّف جلسة الدفع الحالية من حساب الدفع",
                          )}
                          <input
                            name="paymentSessionId"
                            dir="ltr"
                            maxLength={255}
                            placeholder="cs_…"
                            required={!order.paymentIntentId}
                          />
                        </label>
                      )}
                      <label className="field-label">
                        {text(
                          locale,
                          "Review note for the activity log",
                          "ملاحظة المراجعة لسجل النشاط",
                        )}
                        <textarea
                          name="reviewNote"
                          required
                          minLength={10}
                          maxLength={500}
                          rows={3}
                        />
                      </label>
                      {order.status === "payment_review" &&
                        order.reservationStatus === "consumed" &&
                        order.paymentReviewReason === "partial_refund" && (
                          <label>
                            <input
                              type="checkbox"
                              name="approvePartialRefund"
                            />{" "}
                            {text(
                              locale,
                              "Approve fulfilment of all listed items after this partial price refund. I recorded the agreed adjustment above.",
                              "أعتمد تنفيذ جميع القطع المدرجة بعد هذا الاسترداد الجزئي للسعر، وسجّلت التسوية المتفق عليها أعلاه.",
                            )}
                          </label>
                        )}
                      {["payment_mismatch", "refund_mismatch"].includes(
                        order.paymentReviewReason || "",
                      ) && (
                        <p className="preview-note">
                          {text(
                            locale,
                            "Mismatched payment references remain blocked. Investigate every related charge in the payment account; checking one record cannot clear this exception.",
                            "تبقى مراجع الدفع غير المتطابقة محظورة. راجع جميع الدفعات ذات الصلة في حساب الدفع؛ فحص سجل واحد لا يحسم هذه الحالة.",
                          )}
                        </p>
                      )}
                      {Boolean(order.reconcileAttempts) && (
                        <p>
                          {text(
                            locale,
                            `Automatic checks awaiting retry: ${order.reconcileAttempts}.`,
                            `فحوص تلقائية بانتظار إعادة المحاولة: ${order.reconcileAttempts}.`,
                          )}
                        </p>
                      )}
                      <button
                        className="button outline"
                        disabled={busy}
                        type="submit"
                      >
                        {text(
                          locale,
                          busy ? "Checking payment…" : "Check payment account",
                          busy ? "جارٍ التحقّق من الدفع…" : "تحقّق من حساب الدفع",
                        )}
                      </button>
                    </form>
                  )}
                  <div className="table-scroll">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>{text(locale, "Item", "القطعة")}</th>
                          <th>SKU</th>
                          <th>{text(locale, "Quantity", "الكمية")}</th>
                          <th>{text(locale, "Unit price", "سعر الوحدة")}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {order.items?.map((item) => (
                          <tr key={item.id}>
                            <td>
                              {item.productName[locale]} ·{" "}
                              {item.variantLabel[locale]}
                              <VariantAttributeList
                                attributes={item.attributes}
                                locale={locale}
                              />
                              {item.components?.length ? (
                                <ul>
                                  {item.components.map((component) => (
                                    <li key={component.variantId}>
                                      {component.productName[locale]} ·{" "}
                                      {component.variantLabel[locale]} ·{" "}
                                      {component.sku} ·{" "}
                                      {text(locale, "Pack", "جهّز")}{" "}
                                      {component.quantity * item.quantity}
                                      <VariantAttributeList
                                        attributes={component.attributes}
                                        locale={locale}
                                      />
                                    </li>
                                  ))}
                                </ul>
                              ) : null}
                            </td>
                            <td>{item.sku}</td>
                            <td>{item.quantity}</td>
                            <td>{money(item.unitPriceMinor, locale)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: 12,
                      flexWrap: "wrap",
                      marginTop: 20,
                    }}
                  >
                    {order.status === "paid" &&
                      order.fulfillmentStatus === "unfulfilled" && (
                        <button
                          className="button dark"
                          disabled={busy}
                          onClick={() => orderAction("processing")}
                        >
                          {text(locale, "Start fulfilment", "بدء التنفيذ")}
                        </button>
                      )}
                    {order.status === "paid" &&
                      ["unfulfilled", "processing"].includes(
                        order.fulfillmentStatus,
                      ) && (
                        <button
                          className="button outline"
                          disabled={busy}
                          onClick={() => orderAction("fulfilled")}
                        >
                          {text(locale, "Mark fulfilled", "تأكيد التنفيذ")}
                        </button>
                      )}
                    {order.status === "pending_payment" && (
                      <button
                        className="button outline"
                        disabled={busy}
                        onClick={() => orderAction("cancel")}
                      >
                        {text(
                          locale,
                          "Cancel unpaid order",
                          "إلغاء الطلب غير المدفوع",
                        )}
                      </button>
                    )}
                  </div>
                  <p className="preview-note">
                    {text(
                      locale,
                      "Payment status follows verified payment records. Start refunds in the payment account, then use the verification action here to check the result. Returned stock is adjusted separately after inspection.",
                      "تتبع حالة الدفع سجلات الدفع المؤكّدة. ابدأ الاسترداد من حساب الدفع، ثم استخدم إجراء التحقّق هنا لمراجعة النتيجة. يُعدّل مخزون القطع المرتجعة بصورة منفصلة بعد فحصها.",
                    )}
                  </p>
                </div>
              </div>
            )}
            {tab === "content" && (
              <AdminPages
                key={initialPolicy}
                locale={locale}
                initialPolicy={initialPolicy}
              />
            )}
            {tab === "editorial" && <AdminEditorial locale={locale} />}
            {tab === "settings" && settings && (
              <div className="admin-panel">
                <div className="admin-panel-heading">
                  <h2>
                    {text(
                      locale,
                      "Checkout, delivery and tax",
                      "الدفع والتوصيل والضريبة",
                    )}
                  </h2>
                </div>
                <form
                  className="admin-panel-body"
                  onSubmit={saveSettings}
                  key={JSON.stringify(settings.commerce)}
                  style={{ display: "grid", gap: 18 }}
                >
                  <p>
                    {text(
                      locale,
                      "Enter the merchant-approved rates, price mode and delivery countries. Changing the price mode does not convert existing prices or delivery fees; review those amounts before saving. Saving settings does not activate payments unless server credentials and the production checkout gate are also ready.",
                      "أدخل النسب ووضع الأسعار ودول التوصيل المعتمدة. لا يؤدي تغيير وضع الأسعار إلى تحويل الأسعار أو رسوم التوصيل الحالية؛ راجع المبالغ قبل الحفظ. لا يؤدي الحفظ إلى تفعيل الدفع ما لم تكتمل بيانات الاتصال وتفعيل الدفع على الخادم.",
                    )}
                  </p>
                  <label className="field-label">
                    {text(
                      locale,
                      "Tax rate · percent (enter 0 if applicable)",
                      "نسبة الضريبة · بالمئة (أدخل ٠ إن انطبق)",
                    )}
                    <input
                      name="tax"
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      defaultValue={
                        settings.commerce
                          ? settings.commerce.taxRateBps / 100
                          : ""
                      }
                      required
                    />
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      name="pricesIncludeTax"
                      defaultChecked={
                        settings.commerce?.pricesIncludeTax ?? false
                      }
                    />{" "}
                    {text(
                      locale,
                      "Catalogue prices and taxable delivery fees already include VAT. Extract the included amount instead of adding tax again.",
                      "أسعار المنتجات ورسوم التوصيل الخاضعة للضريبة تشمل ضريبة القيمة المضافة. استخرج المبلغ المشمول بدلاً من إضافة الضريبة مجدداً.",
                    )}
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      name="taxShipping"
                      defaultChecked={settings.commerce?.taxShipping ?? false}
                    />{" "}
                    {text(
                      locale,
                      "Apply tax to shipping",
                      "تطبيق الضريبة على التوصيل",
                    )}
                  </label>
                  <label className="field-label">
                    {text(
                      locale,
                      "Delivery zones · one COUNTRY,fee in AED per line",
                      "مناطق التوصيل · دولة،رسوم بالدرهم في كل سطر",
                    )}
                    <textarea
                      name="zones"
                      rows={6}
                      dir="ltr"
                      defaultValue={
                        settings.commerce?.shippingZones
                          .map(
                            (zone) =>
                              `${zone.country},${(zone.feeMinor / 100).toFixed(2)}`,
                          )
                          .join("\n") ?? ""
                      }
                      placeholder="AE,20.00"
                    />
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      name="policiesApproved"
                      defaultChecked={
                        settings.commerce?.policiesApproved ?? false
                      }
                    />{" "}
                    {text(
                      locale,
                      "I have approved the actual merchant identity, delivery, returns, privacy and terms pages.",
                      "اعتمدت بيانات التاجر الفعلية وصفحات التوصيل والإرجاع والخصوصية والشروط.",
                    )}
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      name="enabled"
                      defaultChecked={settings.commerce?.enabled ?? false}
                    />{" "}
                    {text(
                      locale,
                      "Enable these checkout settings",
                      "تفعيل إعدادات الدفع هذه",
                    )}
                  </label>
                  <button className="button dark" disabled={busy}>
                    {text(locale, "Save store settings", "حفظ إعدادات المتجر")}
                  </button>
                  <h3>{text(locale, "Connection status", "حالة الاتصال")}</h3>
                  <div className="readiness-grid">
                    {Object.entries(settings.readiness).map(([key, ready]) => (
                      <div className="readiness-item" key={key}>
                        <ShieldCheck />
                        <div>
                          <h3>{readinessLabel(key, locale)}</h3>
                          <p>
                            {ready
                              ? text(locale, "Configured", "مضبوط")
                              : text(
                                  locale,
                                  "Awaiting configuration",
                                  "بانتظار الإعداد",
                                )}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </form>
              </div>
            )}
            {tab === "audit" && (
              <div className="admin-panel">
                <div className="admin-panel-heading">
                  <h2>
                    {text(locale, "Recorded changes", "التغييرات المسجّلة")}
                  </h2>
                </div>
                <div className="table-scroll">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>{text(locale, "When", "الوقت")}</th>
                        <th>{text(locale, "Action", "الإجراء")}</th>
                        <th>{text(locale, "Record", "السجل")}</th>
                        <th>{text(locale, "Details", "التفاصيل")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {auditPage?.items.map((item) => (
                        <tr key={item.id}>
                          <td>
                            {new Date(item.createdAt).toLocaleString(locale)}
                          </td>
                          <td>
                            {item.action}
                            <br />
                            <small>{item.actor}</small>
                          </td>
                          <td>
                            {item.entityType}
                            <br />
                            <small>{item.entityId}</small>
                          </td>
                          <td>
                            <details>
                              <summary>
                                {text(locale, "View changes", "عرض التغييرات")}
                              </summary>
                              <pre
                                style={{
                                  whiteSpace: "pre-wrap",
                                  overflowWrap: "anywhere",
                                  maxWidth: 360,
                                }}
                              >
                                {JSON.stringify(item.details, null, 2)}
                              </pre>
                            </details>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {auditPage?.items.length === 0 && (
                    <p className="admin-panel-body">
                      {text(
                        locale,
                        "No recorded changes yet.",
                        "لا توجد تغييرات مسجّلة بعد.",
                      )}
                    </p>
                  )}
                </div>
                <Pager
                  page={page}
                  total={auditPage?.total ?? 0}
                  onPage={setPage}
                  disabled={loading}
                  locale={locale}
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
