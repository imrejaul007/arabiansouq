"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Globe2,
  Settings,
  BookOpen,
  Users,
  ShieldCheck,
  CheckCircle2,
  Circle,
  ExternalLink,
  LogOut,
  Loader2,
  AlertCircle,
} from "lucide-react";
import {
  products,
  brands,
  localize,
  formatPrice,
  type Locale,
} from "@/lib/catalog";
import { text } from "@/lib/site";
import { Wordmark } from "./site-shell";
type Overview = {
  products: {
    id: string;
    title: string;
    status: "ACTIVE" | "DRAFT" | "ARCHIVED";
    totalInventory: number;
  }[];
  orders: {
    id: string;
    name: string;
    createdAt: string;
    financialStatus: string | null;
    total: { amount: string; currencyCode: string };
  }[];
  counts: {
    products: { count: number; precision: string };
    orders: { count: number; precision: string };
  };
  ordersWindowDays: number;
  nativeAdminUrl: string;
};
type Links = {
  home: string;
  products: string;
  orders: string;
  customers: string;
  discounts: string;
  settings: string;
} | null;
function displayCount(
  value: { count: number; precision: string } | undefined,
  locale: Locale,
) {
  if (!value) return "—";
  const count = new Intl.NumberFormat(locale).format(value.count);
  return value.precision === "AT_LEAST"
    ? text(locale, `At least ${count}`, `على الأقل ${count}`)
    : count;
}

export function AdminStudio({
  locale,
  authConfigured,
  commerceConfigured,
  authenticated,
  nativeLinks,
  checkoutConfigured,
}: {
  locale: Locale;
  authConfigured: boolean;
  commerceConfigured: boolean;
  authenticated: boolean;
  nativeLinks: Links;
  checkoutConfigured: boolean;
}) {
  const [tab, setTab] = useState("overview");
  const [signedIn, setSignedIn] = useState(authenticated);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<Overview | null>(null);
  const preview = !authConfigured;
  const nav = [
    { id: "overview", icon: LayoutDashboard, en: "Overview", ar: "نظرة عامة" },
    { id: "products", icon: Package, en: "Products", ar: "المنتجات" },
    { id: "orders", icon: ShoppingBag, en: "Orders", ar: "الطلبات" },
    { id: "brands", icon: Users, en: "Our houses", ar: "العلامات" },
    {
      id: "content",
      icon: BookOpen,
      en: "Content & languages",
      ar: "المحتوى واللغات",
    },
    {
      id: "settings",
      icon: Settings,
      en: "Launch settings",
      ar: "إعدادات الإطلاق",
    },
  ];
  async function load() {
    setError("");
    try {
      const response = await fetch("/api/admin/overview", {
        cache: "no-store",
      });
      if (!response.ok) throw new Error("load");
      setData(await response.json());
    } catch {
      setError(
        text(
          locale,
          "Live store data is unavailable. Check the store connection and permissions.",
          "بيانات المتجر غير متاحة. تحقّق من اتصال المتجر والصلاحيات.",
        ),
      );
    }
  }
  useEffect(() => {
    if (signedIn && commerceConfigured) void load();
  }, [signedIn, commerceConfigured]);
  async function login(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      setPassword("");
      if (!r.ok) throw new Error("auth");
      setSignedIn(true);
    } catch {
      setError(
        text(
          locale,
          "Unable to sign in. Check your credentials or try again later.",
          "تعذّر تسجيل الدخول. تحقّق من بياناتك أو حاول لاحقًا.",
        ),
      );
    } finally {
      setBusy(false);
    }
  }
  async function logout() {
    setBusy(true);
    try {
      const r = await fetch("/api/admin/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      if (!r.ok) throw new Error();
      setSignedIn(false);
      setData(null);
    } catch {
      setError(
        text(
          locale,
          "Sign-out failed. Please retry.",
          "تعذّر تسجيل الخروج. حاول مجدّدًا.",
        ),
      );
    } finally {
      setBusy(false);
    }
  }
  async function changeStatus(productId: string, status: string) {
    if (
      !window.confirm(
        text(
          locale,
          `Change this product to ${status}? This affects this product across all sales channels of the connected Shopify store.`,
          `تغيير حالة المنتج إلى ${status}؟ يسري هذا التغيير على جميع قنوات البيع في متجر Shopify المتصل.`,
        ),
      )
    )
      return;
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, status }),
      });
      if (!r.ok) throw new Error();
      await load();
    } catch {
      setError(
        text(
          locale,
          "The product could not be updated. No success has been assumed.",
          "تعذّر تحديث المنتج. لم يُفترض نجاح التغيير.",
        ),
      );
    } finally {
      setBusy(false);
    }
  }
  const readiness = [
    {
      ok: true,
      en: "Arabic & English storefront",
      ar: "واجهة عربية وإنجليزية",
      detailEn: "Server-rendered language, direction and metadata.",
      detailAr: "لغة واتجاه وبيانات وصفية من الخادم.",
    },
    {
      ok: commerceConfigured,
      en: "Commerce connection",
      ar: "اتصال التجارة",
      detailEn: commerceConfigured
        ? "Credentials configured; verify a real test order."
        : "Connect the approved Shopify store.",
      detailAr: commerceConfigured
        ? "بيانات الاتصال مضبوطة؛ اختبر طلبًا فعليًا."
        : "اربط متجر Shopify المعتمد.",
    },
    {
      ok: authConfigured,
      en: "Owner authentication",
      ar: "تسجيل دخول المالك",
      detailEn: authConfigured
        ? "Secure owner session configured."
        : "Set a unique password hash and session secret.",
      detailAr: authConfigured
        ? "جلسة آمنة للمالك مضبوطة."
        : "اضبط تجزئة كلمة مرور فريدة ومفتاح الجلسة.",
    },
    {
      ok: checkoutConfigured,
      en: "Purchase activation",
      ar: "تفعيل الشراء",
      detailEn: checkoutConfigured
        ? "Enabled; monitor provider and fulfilment."
        : "Disabled until catalogue, payment and delivery QA.",
      detailAr: checkoutConfigured
        ? "مفعّل؛ راقب المزوّد وتنفيذ الطلبات."
        : "معطّل حتى مراجعة المنتجات والدفع والتوصيل.",
    },
    {
      ok: false,
      en: "Approved catalogue & policies",
      ar: "المنتجات والسياسات المعتمدة",
      detailEn:
        "Replace samples and verify actual materials, prices and stock.",
      detailAr: "استبدل الأمثلة وتحقّق من المواد والأسعار والمخزون.",
    },
    {
      ok: false,
      en: "Shared stock & operations",
      ar: "المخزون المشترك والعمليات",
      detailEn: "Validate channel allocations and end-to-end order recovery.",
      detailAr: "تحقّق من توزيع المخزون واستعادة الطلبات.",
    },
  ];
  const demoTable = (
    <div className="table-scroll">
      <table className="admin-table">
        <thead>
          <tr>
            <th>{text(locale, "Product", "المنتج")}</th>
            <th>{text(locale, "House", "العلامة")}</th>
            <th>{text(locale, "Preview price", "سعر المعاينة")}</th>
            <th>{text(locale, "Status", "الحالة")}</th>
            <th>{text(locale, "Languages", "اللغات")}</th>
          </tr>
        </thead>
        <tbody>
          {products
            .slice(0, tab === "overview" ? 6 : products.length)
            .map((p) => (
              <tr key={p.id}>
                <td>
                  <Link
                    className="admin-product-cell"
                    href={`/${locale}/products/${p.slug}`}
                  >
                    <div className="admin-product-thumb">
                      <Image src={p.image} alt="" fill sizes="36px" />
                    </div>
                    <span>{localize(p.name, locale)}</span>
                  </Link>
                </td>
                <td>{p.brand.replaceAll("-", " ").toUpperCase()}</td>
                <td>{formatPrice(p.price, locale)}</td>
                <td>
                  <span className="status-chip pending">
                    {text(
                      locale,
                      "Sample · not for sale",
                      "مثال · غير معروض للبيع",
                    )}
                  </span>
                </td>
                <td>AR · EN</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link href={`/${locale}`}>
          <Wordmark />
        </Link>
        <div className="studio-label">COMMERCE STUDIO</div>
        <nav>
          {nav.map((n) => (
            <button
              key={n.id}
              className={tab === n.id ? "active" : ""}
              onClick={() => setTab(n.id)}
            >
              <n.icon />
              {text(locale, n.en, n.ar)}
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
            <h1>
              {text(
                locale,
                nav.find((n) => n.id === tab)!.en,
                nav.find((n) => n.id === tab)!.ar,
              )}
            </h1>
            <p>
              {text(
                locale,
                "Arabian SouQ · Your houses, together.",
                "السوق العربي · علاماتك في مكان واحد.",
              )}
            </p>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span className="admin-status">
              {preview
                ? text(locale, "Review workspace", "مساحة مراجعة")
                : text(locale, "Owner studio", "إدارة المالك")}
            </span>
            {signedIn && (
              <button
                className="icon-button"
                onClick={logout}
                disabled={busy}
                aria-label={text(locale, "Sign out", "تسجيل الخروج")}
              >
                <LogOut size={18} />
              </button>
            )}
          </div>
        </div>
        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}
        {authConfigured && !signedIn ? (
          <form className="admin-login" onSubmit={login}>
            <ShieldCheck size={30} />
            <h2>
              {text(locale, "Welcome to your studio.", "مرحبًا بك في الإدارة.")}
            </h2>
            <p>
              {text(
                locale,
                "Sign in with your owner password. Store operations are protected on the server.",
                "سجّل الدخول بكلمة مرور المالك. عمليات المتجر محمية على الخادم.",
              )}
            </p>
            <label className="field-label">
              {text(locale, "Password", "كلمة المرور")}
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                maxLength={256}
              />
            </label>
            <button className="button dark" disabled={busy}>
              {busy ? <Loader2 size={18} /> : null}
              {text(locale, "Sign in securely", "تسجيل دخول آمن")}
            </button>
          </form>
        ) : (
          <>
            {preview && (
              <div className="admin-banner">
                <ShieldCheck size={27} />
                <div>
                  <h2>
                    {text(
                      locale,
                      "A clear view of your new store.",
                      "رؤية واضحة لمتجرك الجديد.",
                    )}
                  </h2>
                  <p>
                    {text(
                      locale,
                      "This workspace shows the sample catalogue and launch requirements. There are no live orders, customers or sales figures. Protected actions remain locked.",
                      "تعرض هذه المساحة أمثلة المنتجات ومتطلبات الإطلاق. لا توجد طلبات أو عملاء أو أرقام مبيعات فعلية. الإجراءات المحمية تظلّ مقفلة.",
                    )}
                  </p>
                </div>
              </div>
            )}
            {tab === "overview" && (
              <>
                <div className="admin-metrics">
                  <div className="metric">
                    <span className="metric-label">
                      {text(
                        locale,
                        preview ? "Preview products" : "Products",
                        preview ? "منتجات المعاينة" : "المنتجات",
                      )}
                    </span>
                    <strong>
                      {preview
                        ? products.length
                        : displayCount(data?.counts.products, locale)}
                    </strong>
                    <small>
                      {text(
                        locale,
                        preview
                          ? "Examples awaiting approval"
                          : "Provider product count",
                        preview
                          ? "أمثلة بانتظار الاعتماد"
                          : "عدد منتجات المزوّد",
                      )}
                    </small>
                  </div>
                  <div className="metric">
                    <span className="metric-label">
                      {text(locale, "Brand houses", "العلامات")}
                    </span>
                    <strong>3</strong>
                    <small>Al Mutalib · 10 Stone · Al Rida</small>
                  </div>
                  <div className="metric">
                    <span className="metric-label">
                      {text(
                        locale,
                        "Orders (last 60 days)",
                        "الطلبات (آخر ٦٠ يومًا)",
                      )}
                    </span>
                    <strong>{displayCount(data?.counts.orders, locale)}</strong>
                    <small>
                      {text(
                        locale,
                        "Live commerce connection required",
                        "يتطلّب اتصال التجارة الفعلي",
                      )}
                    </small>
                  </div>
                  <div className="metric">
                    <span className="metric-label">
                      {text(locale, "Storefront languages", "لغات المتجر")}
                    </span>
                    <strong>2</strong>
                    <small>
                      {text(locale, "Arabic · English", "العربية · الإنجليزية")}
                    </small>
                  </div>
                </div>
                <div className="admin-panel">
                  <div className="admin-panel-heading">
                    <h2>{text(locale, "Your collection", "مجموعتك")}</h2>
                    <button
                      className="text-link"
                      onClick={() => setTab("products")}
                    >
                      {text(locale, "View all", "عرض الكل")}
                    </button>
                  </div>
                  {preview ? (
                    demoTable
                  ) : (
                    <div className="admin-panel-body">
                      <p className="bag-status">
                        {data
                          ? text(
                              locale,
                              `${data.products.length} recent products loaded from Shopify.`,
                              `${data.products.length} منتجًا حديثًا من Shopify.`,
                            )
                          : text(
                              locale,
                              "Connect the store to load actual product information.",
                              "اربط المتجر لعرض معلومات المنتجات الفعلية.",
                            )}
                      </p>
                      <button
                        className="button outline small"
                        onClick={() => setTab("products")}
                      >
                        {text(locale, "Open products", "افتح المنتجات")}
                      </button>
                    </div>
                  )}
                </div>
                <div className="admin-panel">
                  <div className="admin-panel-heading">
                    <h2>
                      {text(locale, "Launch readiness", "جاهزية الإطلاق")}
                    </h2>
                    <span>
                      {text(
                        locale,
                        "Verified configuration, not a sales claim",
                        "حالة الإعدادات، وليست ادّعاء مبيعات",
                      )}
                    </span>
                  </div>
                  <div className="admin-panel-body readiness-grid">
                    {readiness.map((item, i) => (
                      <div className="readiness-item" key={i}>
                        {item.ok ? <CheckCircle2 /> : <Circle />}
                        <div>
                          <h3>{text(locale, item.en, item.ar)}</h3>
                          <p>{text(locale, item.detailEn, item.detailAr)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
            {tab === "products" && (
              <div className="admin-panel">
                <div className="admin-panel-heading">
                  <h2>
                    {text(locale, "Products & variants", "المنتجات والخيارات")}
                  </h2>
                  {nativeLinks && signedIn && (
                    <a
                      className="button outline small"
                      href={nativeLinks.products}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {text(locale, "Manage in Shopify", "الإدارة في Shopify")}
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
                {preview ? (
                  demoTable
                ) : data ? (
                  <>
                    <div className="admin-panel-body bag-status">
                      {text(
                        locale,
                        "Status changes apply across this Shopify store’s channels. Use native admin for inventory, pricing, variants and translations.",
                        "تسري تغييرات الحالة على قنوات متجر Shopify. استخدم الإدارة الأصلية للمخزون والأسعار والخيارات والترجمات.",
                      )}
                    </div>
                    <div className="table-scroll">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>{text(locale, "Product", "المنتج")}</th>
                            <th>{text(locale, "Inventory", "المخزون")}</th>
                            <th>{text(locale, "Status", "الحالة")}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {data.products.map((p) => (
                            <tr key={p.id}>
                              <td>{p.title}</td>
                              <td>{p.totalInventory}</td>
                              <td>
                                <select
                                  value={p.status}
                                  disabled={busy}
                                  onChange={(e) =>
                                    changeStatus(p.id, e.target.value)
                                  }
                                  aria-label={text(
                                    locale,
                                    `Status of ${p.title}`,
                                    `حالة ${p.title}`,
                                  )}
                                >
                                  <option value="ACTIVE">ACTIVE</option>
                                  <option value="DRAFT">DRAFT</option>
                                  <option value="ARCHIVED">ARCHIVED</option>
                                </select>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                ) : (
                  <div className="empty-state">
                    <Package />
                    <p>
                      {text(
                        locale,
                        "Connect the approved Shopify store to manage real products.",
                        "اربط متجر Shopify المعتمد لإدارة المنتجات الفعلية.",
                      )}
                    </p>
                  </div>
                )}
              </div>
            )}
            {tab === "orders" && (
              <div className="admin-panel">
                <div className="admin-panel-heading">
                  <h2>{text(locale, "Recent orders", "الطلبات الأخيرة")}</h2>
                  {nativeLinks && signedIn && (
                    <a
                      className="button outline small"
                      href={nativeLinks.orders}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {text(
                        locale,
                        "Fulfilment & refunds",
                        "التنفيذ والاسترداد",
                      )}
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
                {data?.orders.length ? (
                  <div className="table-scroll">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>{text(locale, "Order", "الطلب")}</th>
                          <th>{text(locale, "Date", "التاريخ")}</th>
                          <th>{text(locale, "Payment", "الدفع")}</th>
                          <th>{text(locale, "Total", "الإجمالي")}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.orders.map((o) => (
                          <tr key={o.id}>
                            <td>{o.name}</td>
                            <td>
                              {new Intl.DateTimeFormat(locale).format(
                                new Date(o.createdAt),
                              )}
                            </td>
                            <td>{o.financialStatus || "—"}</td>
                            <td>
                              {o.total.amount} {o.total.currencyCode}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="empty-state">
                    <ShoppingBag size={38} />
                    <h2>
                      {text(
                        locale,
                        "Your orders will live here.",
                        "ستظهر طلباتك هنا.",
                      )}
                    </h2>
                    <p>
                      {text(
                        locale,
                        "Once commerce is connected, this view displays actual recent orders. Payments, shipping and refunds remain managed by the commerce provider.",
                        "بعد ربط التجارة، يعرض هذا القسم الطلبات الفعلية الأخيرة. تُدار المدفوعات والشحن والاسترداد لدى مزوّد التجارة.",
                      )}
                    </p>
                  </div>
                )}
              </div>
            )}
            {tab === "brands" && (
              <div className="admin-panel">
                <div className="admin-panel-heading">
                  <h2>
                    {text(locale, "Your brand houses", "علاماتك التجارية")}
                  </h2>
                </div>
                <div className="admin-panel-body">
                  {brands
                    .filter((b) => b.id !== "arabian-souq")
                    .map((b) => (
                      <Link
                        className="admin-brand"
                        href={`/${locale}/brands/${b.id}`}
                        key={b.id}
                      >
                        <div>
                          <strong>{b.wordmark}</strong>
                          <br />
                          <span>{localize(b.tagline, locale)}</span>
                        </div>
                        <span>
                          {products.filter((p) => p.brand === b.id).length}{" "}
                          {text(locale, "preview pieces", "قطع للمعاينة")}
                        </span>
                      </Link>
                    ))}
                  <p className="bag-status">
                    {text(
                      locale,
                      "Product brand mappings are explicit. Add a new house with its catalogue configuration and bilingual content before publishing.",
                      "ربط المنتجات بالعلامات محدّد بوضوح. أضف العلامة ومحتواها باللغتين قبل النشر.",
                    )}
                  </p>
                </div>
              </div>
            )}
            {tab === "content" && (
              <div className="admin-panel">
                <div className="admin-panel-heading">
                  <h2>
                    {text(locale, "Content & localization", "المحتوى والترجمة")}
                  </h2>
                </div>
                <div className="admin-panel-body">
                  <div className="readiness-grid">
                    <Link className="readiness-item" href="/ar">
                      <Globe2 />
                      <div>
                        <h3>العربية</h3>
                        <p>
                          {text(
                            locale,
                            "RTL storefront · Arabic descriptions and navigation",
                            "واجهة من اليمين إلى اليسار · أوصاف وقوائم عربية",
                          )}
                        </p>
                      </div>
                    </Link>
                    <Link className="readiness-item" href="/en">
                      <Globe2 />
                      <div>
                        <h3>English</h3>
                        <p>
                          {text(
                            locale,
                            "English storefront · localized shopping journey",
                            "واجهة إنجليزية · تجربة تسوّق مترجمة",
                          )}
                        </p>
                      </div>
                    </Link>
                    <Link
                      className="readiness-item"
                      href={`/${locale}/journal`}
                    >
                      <BookOpen />
                      <div>
                        <h3>
                          {text(
                            locale,
                            "Six bilingual guides",
                            "ستة أدلّة باللغتين",
                          )}
                        </h3>
                        <p>
                          {text(
                            locale,
                            "Sizing, fragrance and thoughtful gifting.",
                            "المقاسات والعطور والهدايا.",
                          )}
                        </p>
                      </div>
                    </Link>
                    <Link className="readiness-item" href={`/${locale}/about`}>
                      <Users />
                      <div>
                        <h3>
                          {text(
                            locale,
                            "Brand & customer pages",
                            "صفحات العلامة والعملاء",
                          )}
                        </h3>
                        <p>
                          {text(
                            locale,
                            "Story, help, policies and launch information.",
                            "الحكاية والمساعدة والسياسات ومعلومات الإطلاق.",
                          )}
                        </p>
                      </div>
                    </Link>
                  </div>
                  <p className="preview-note">
                    {text(
                      locale,
                      "Live product translations are managed in Shopify. Editorial guides are version-controlled in the repository.",
                      "تُدار ترجمة المنتجات الفعلية في Shopify. تُحفظ الأدلة التحريرية مع إصدارات الكود.",
                    )}
                  </p>
                </div>
              </div>
            )}
            {tab === "settings" && (
              <div className="admin-panel">
                <div className="admin-panel-heading">
                  <h2>
                    {text(locale, "Connections & launch", "الاتصالات والإطلاق")}
                  </h2>
                </div>
                <div className="admin-panel-body">
                  <div className="readiness-grid">
                    {readiness.map((item, i) => (
                      <div key={i} className="readiness-item">
                        {item.ok ? <CheckCircle2 /> : <Circle />}
                        <div>
                          <h3>{text(locale, item.en, item.ar)}</h3>
                          <p>{text(locale, item.detailEn, item.detailAr)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="preview-note">
                    {text(
                      locale,
                      "Credentials belong in Vercel’s encrypted environment settings, never in this public repository. Full team roles, payouts, taxes, delivery and return workflows are managed in Shopify.",
                      "تُحفظ بيانات الاتصال في إعدادات بيئة Vercel المشفّرة، وليس في المستودع العام. تُدار صلاحيات الفريق والتحويلات والضرائب والتوصيل والإرجاع في Shopify.",
                    )}
                  </p>
                  {nativeLinks && signedIn && (
                    <a
                      className="button outline"
                      href={nativeLinks.settings}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {text(
                        locale,
                        "Open commerce settings",
                        "افتح إعدادات التجارة",
                      )}
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
