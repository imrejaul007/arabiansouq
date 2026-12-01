import Link from "next/link";
import { UserRound } from "lucide-react";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { pageMetadata, text } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    ...pageMetadata(
      locale,
      text(locale, "Orders & saved pieces", "الطلبات والقطع المحفوظة"),
      text(
        locale,
        "Find an Arabian SouQ order or return to the pieces saved on this device.",
        "تتبّع طلبك من السوق العربي أو عد إلى القطع المحفوظة على هذا الجهاز.",
      ),
      "/account",
    ),
    robots: { index: false, follow: true },
  };
}

export default async function AccountPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <section className="container page-section">
      <div className="empty-state">
        <UserRound size={42} strokeWidth={1.2} aria-hidden="true" />
        <p className="eyebrow">
          {text(locale, "YOUR ARABIAN SOUQ", "السوق العربي، على ذوقك")}
        </p>
        <h1>
          {text(locale, "Your orders. Your favourites.", "طلباتك. مفضّلاتك.")}
        </h1>
        <p>
          {text(
            locale,
            "Use the private order details provided after checkout to check an order. Keep your order link private: it grants access to that order’s status.",
            "استخدم بيانات الطلب الخاصة التي تظهر بعد إتمام الطلب لمتابعته. احتفظ برابط طلبك لنفسك، فهو يتيح الوصول إلى حالة ذلك الطلب.",
          )}
        </p>
        <Link className="button dark" href={`/${locale}/orders/track`}>
          {text(locale, "Track an order", "تتبّع طلباً")}
        </Link>
        <p style={{ marginTop: 24 }}>
          {text(
            locale,
            "No sign-in is needed to browse or save pieces. Your favourites and bag are saved in this browser and do not create an account or an order.",
            "لا تحتاج إلى تسجيل الدخول للتصفّح أو حفظ القطع. تُحفظ مفضّلاتك وحقيبتك في هذا المتصفّح، ولا تُنشئ حساباً أو طلباً.",
          )}
        </p>
        <Link className="text-link" href={`/${locale}/wishlist`}>
          {text(locale, "Your saved pieces", "قطعك المحفوظة")}
        </Link>
        <p style={{ marginTop: 24 }}>
          <Link className="text-link" href={`/${locale}/shop`}>
            {text(locale, "Explore the collection", "استكشف المجموعة")}
          </Link>
        </p>
      </div>
    </section>
  );
}
