"use client";
import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { cleanPath, token, type Action } from "@/lib/measurement";
const preference = "asq-measure-v1";
type Choice = "off" | "store" | "all";
function choice() {
  try {
    return localStorage.getItem(preference);
  } catch {
    return null;
  }
}
let frame: HTMLIFrameElement | undefined,
  ready = false;
let pending: unknown[] = [];
function stop() {
  frame?.remove();
  frame = undefined;
  ready = false;
  pending = [];
}
function forward(data: unknown) {
  if (choice() !== "all") return;
  if (!frame) {
    const el = (frame = document.createElement("iframe"));
    // Opaque origin prevents container scripts from reading checkout fields.
    el.sandbox.add("allow-scripts");
    el.hidden = true;
    el.title = "Measurement";
    el.referrerPolicy = "no-referrer";
    el.src = "/api/analytics/frame";
    el.onload = () => {
      if (frame !== el || choice() !== "all") return;
      ready = true;
      for (const item of pending) el.contentWindow?.postMessage(item, "*");
      pending = [];
    };
    document.body.append(el);
  }
  if (ready) frame.contentWindow?.postMessage(data, "*");
  else pending = [...pending.slice(-99), data];
}
type Item = { item_id: string; quantity: number; price?: number };
type Detail = {
  product?: string;
  variant?: string;
  quantity?: number;
  value?: number;
  control?: string;
  destination?: string;
  items?: Item[];
  transaction_id?: string;
};
export function measure(event: Action | "purchase", d: Detail = {}) {
  try {
    const mode = choice(),
      page = cleanPath(location.pathname);
    if (!page || !["store", "all"].includes(mode || "")) return;
    const now = Date.now(),
      params = new URLSearchParams(location.search);
    if (
      !sessionStorage.asqVisit ||
      now - Number(sessionStorage.asqLast) > 1800000
    ) {
      sessionStorage.asqVisit = crypto.randomUUID();
      sessionStorage.asqSource =
        token(params.get("utm_source")) || "direct_or_unknown";
      sessionStorage.asqCampaign = token(params.get("utm_campaign"));
    }
    sessionStorage.asqLast = String(now);
    const product = token(d.product || page.match(/\/products\/([^/]+)/)?.[1]),
      variant = token(d.variant);
    const control = (d.control || "")
      .replace(/[^\p{L}\p{M}\p{N} _+./:()-]/gu, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 90);
    const row = {
      id: crypto.randomUUID(),
      visit: sessionStorage.asqVisit,
      event,
      page,
      product,
      variant,
      control,
      destination: cleanPath(d.destination || ""),
      source: token(sessionStorage.asqSource),
      campaign: token(sessionStorage.asqCampaign),
      device:
        innerWidth < 768 ? "mobile" : innerWidth < 1024 ? "tablet" : "desktop",
      quantity: d.quantity || 0,
      amount_minor: Math.round((d.value || 0) * 100),
    };
    if (event !== "purchase")
      void fetch("/api/analytics", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Store-Consent": "yes",
        },
        body: JSON.stringify(row),
        keepalive: true,
        referrerPolicy: "strict-origin",
        credentials: "omit",
      }).catch(() => {});
    if (mode !== "all" || event === "preview_add") return;
    if (event === "purchase") {
      if (
        !d.transaction_id ||
        localStorage.getItem("asq-paid-" + d.transaction_id)
      )
        return;
      row.id = d.transaction_id;
      localStorage.setItem("asq-paid-" + row.id, "1");
    }
    const { visit, ...safe } = row;

    forward({
      ...safe,
      kind: "store",
      client: visit,
      value: d.value,
      transaction_id: d.transaction_id,
      items:
        d.items ||
        (variant || product
          ? [
              {
                item_id: variant || product,
                quantity: d.quantity || 1,
                price:
                  d.value === undefined
                    ? undefined
                    : d.value / (d.quantity || 1),
              },
            ]
          : []),
    });
  } catch {
    /* Measurement must never interrupt shopping. */
  }
}
function capture(e: Event) {
  if (!(e.target instanceof Element) || e.target.closest("[data-private]"))
    return;
  const el = e.target.closest<HTMLElement>(
    "a,button,summary,select,input,[role=button],[role=tab],[role=link],[role=option],[data-track],form",
  );
  if (!el) return;
  if (
    e.type === "change" &&
    !el.matches(
      "select,input[type=checkbox],input[type=radio],input[type=range]",
    )
  )
    return;
  if (
    e.type === "click" &&
    el.matches("form,select,input:not([type=submit],[type=button])")
  )
    return;
  const a = el.closest("a"),
    url = a ? new URL(a.href, location.href) : null;
  const destination =
    url?.origin === location.origin ? cleanPath(url.pathname) : "";
  if (url?.pathname.match(/^\/(en|ar)\/admin/)) return;
  const product =
    el.closest<HTMLElement>("[data-product]")?.dataset.product ||
    destination.match(/\/products\/([^/]+)/)?.[1];
  const area =
    el.closest("header,footer,nav,dialog,main,aside")?.tagName.toLowerCase() ||
    "body";
  // Never read form values, free text, query strings, addresses or WhatsApp message bodies.
  const label =
    el.dataset.track ||
    (destination ? destination : "") ||
    el.getAttribute("name") ||
    el.classList[0] ||
    el.tagName;
  const control = area + " / " + label;
  let action: Action = "click";
  if (e.type === "submit")
    action = el.querySelector("input[type=search],input[name=q]")
      ? "search"
      : "submit_form";
  else if (e.type === "change") action = "change_option";
  else if (
    url &&
    (/(^|\.)(wa\.me|whatsapp\.com)$/.test(url.hostname) ||
      url.protocol === "whatsapp:")
  )
    action = "whatsapp";
  else if (url?.protocol === "tel:") action = "phone";
  else if (url?.protocol === "mailto:") action = "email";
  else if (
    /buy now|اشتر الآن|اشتري الآن/i.test(
      el.dataset.track || el.textContent || "",
    )
  )
    action = "buy_now";
  else if (destination.includes("/products/")) action = "select_item";
  measure(action, {
    control,
    product,
    destination,
    variant:
      (destination.includes("/products/")
        ? token(url?.searchParams.get("variant"))
        : "") || el.closest<HTMLElement>("[data-variant]")?.dataset.variant,
  });
}
let last = "";
export function Measurement() {
  const path = usePathname(),
    search = useSearchParams().toString(),
    ar = path.startsWith("/ar");
  const [open, setOpen] = useState(false),
    [mode, setMode] = useState<string | null>(null);
  useEffect(() => {
    const sync = () => {
      const m = choice();
      setMode(m);
      setOpen(!m);
      if (m !== "all") stop();
      if (!m || m === "off") {
        try {
          for (const key of ["asqVisit", "asqLast", "asqSource", "asqCampaign"])
            sessionStorage.removeItem(key);
        } catch {
          /* storage unavailable */
        }
      }
    };
    sync();
    window.addEventListener("storage", sync);
    for (const type of ["click", "change", "submit"])
      document.addEventListener(type, capture, true);
    return () => {
      stop();
      last = "";
      window.removeEventListener("storage", sync);
      for (const type of ["click", "change", "submit"])
        document.removeEventListener(type, capture, true);
    };
  }, []);
  useEffect(() => {
    if (!mode || mode === "off") {
      last = "";
      return;
    }
    const key = path + "?" + search + mode;
    if (last === key) return;
    last = key;
    measure("page_view");
    if (path.endsWith("/shop") && new URLSearchParams(search).has("q")) {
      const count = document.querySelector<HTMLElement>("[data-result-count]")
        ?.dataset.resultCount;
      if (count !== undefined)
        measure("search_results", {
          quantity: Number(count),
          control: count === "0" ? "empty" : "matches",
        });
    }
    if (path.includes("/products/"))
      measure("view_item", {
        variant:
          document.querySelector<HTMLElement>(".pdp-grid")?.dataset.variant,
      });
    if (path.endsWith("/cart")) measure("view_cart");
    if (path.endsWith("/checkout")) measure("begin_checkout");
  }, [mode, path, search]);
  function select(m: Choice) {
    try {
      localStorage.setItem(preference, m);
      if (m === "off")
        for (const k of ["asqVisit", "asqLast", "asqSource", "asqCampaign"])
          sessionStorage.removeItem(k);
    } catch {
      stop();
    }
    if (m !== "all") stop();
    setMode(choice());
    setOpen(false);
  }
  return (
    <div data-private>
      <button type="button" onClick={() => setOpen(true)}>
        {ar ? "خيارات الخصوصية" : "Privacy choices"}
      </button>
      {open && (
        <section
          className="measure-panel"
          aria-label={ar ? "الخصوصية" : "Privacy choices"}
        >
          <strong>{ar ? "خيارات الخصوصية" : "Your privacy choices"}</strong>
          <p>
            {ar
              ? "بموافقتك، نقيس الزيارات والنقرات والتسوّق. السماح بالكل يشارك النشاط مع أدوات التسويق المفعّلة مثل ميتا وغوغل. يمكنك تغيير اختيارك من أسفل الصفحة."
              : "Allow store analytics to measure visits, clicks and shopping. Allow all also shares activity with configured advertising and analytics partners such as Meta and Google. Change your choice in the footer."}{" "}
            <a href={ar ? "/ar/privacy" : "/en/privacy"}>
              {ar ? "التفاصيل" : "Details"}
            </a>
          </p>
          {(["off", "store", "all"] as const).map((m, i) => (
            <button
              type="button"
              key={m}
              aria-pressed={mode === m}
              onClick={() => select(m)}
            >
              {
                (ar
                  ? ["رفض الاختياري", "تحليلات المتجر فقط", "السماح بالكل"]
                  : ["Reject optional", "Store analytics only", "Allow all"])[i]
              }
            </button>
          ))}
        </section>
      )}
    </div>
  );
}
