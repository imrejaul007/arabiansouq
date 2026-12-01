import Link from "next/link";
import { UserRound } from "lucide-react";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { pageMetadata, text } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

function customerAccountUrl(): string | null {
  const value = process.env.SHOPIFY_CUSTOMER_ACCOUNT_URL?.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.port ||
      !url.hostname.includes(".")
    )
      return null;
    return url.toString();
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    ...pageMetadata(
      locale,
      text(locale, "Your account", "حسابك"),
      text(
        locale,
        "Your Arabian SouQ account and saved collection.",
        "حسابك ومجموعتك المحفوظة في السوق العربي.",
      ),
      "/account",
    ),
    robots: { index: false, follow: true },
  };
}

export default async function AccountPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const accountUrl = customerAccountUrl();

  return (
    <section className="container page-section">
      <div className="empty-state">
        <UserRound size={42} strokeWidth={1.2} aria-hidden="true" />
        <p className="eyebrow">
          {text(locale, "YOUR ARABIAN SOUQ", "السوق العربي، على ذوقك")}
        </p>
        <h1>
          {accountUrl
            ? text(locale, "Welcome back.", "أهلاً بعودتك.")
            : text(locale, "A place of your own.", "مساحة تخصّك.")}
        </h1>
        {accountUrl ? (
          <>
            <p>
              {text(
                locale,
                "Continue to our secure customer account service to sign in. Your account details are handled there.",
                "تابع إلى خدمة حسابات العملاء الآمنة لتسجيل الدخول. تُدار بيانات حسابك هناك.",
              )}
            </p>
            <a
              className="button dark"
              href={accountUrl}
              rel="noopener noreferrer"
            >
              {text(locale, "Continue to sign in", "المتابعة لتسجيل الدخول")}
            </a>
          </>
        ) : (
          <>
            <p>
              {text(
                locale,
                "Customer accounts will open with the store. For now, discover the collection and save your favourite pieces on this device—no sign-in needed.",
                "ستُفتح حسابات العملاء مع إطلاق المتجر. وحتى ذلك الحين، اكتشف المجموعة واحفظ قطعك المفضّلة على هذا الجهاز، من دون الحاجة إلى تسجيل الدخول.",
              )}
            </p>
            <Link className="button dark" href={`/${locale}/wishlist`}>
              {text(locale, "Your saved pieces", "قطعك المحفوظة")}
            </Link>
          </>
        )}
        <p style={{ marginTop: 24 }}>
          <Link className="text-link" href={`/${locale}/shop`}>
            {text(locale, "Explore the collection", "استكشف المجموعة")}
          </Link>
        </p>
      </div>
    </section>
  );
}
