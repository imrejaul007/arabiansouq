"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: "#faf9f6",
          color: "#173c2e",
          fontFamily: "Arial, sans-serif",
          lineHeight: 1.8,
        }}
      >
        <main
          style={{
            maxWidth: 580,
            margin: "14vh auto",
            padding: 28,
            textAlign: "center",
          }}
        >
          <p style={{ letterSpacing: "0.16em", fontSize: 13 }}>ARABIAN SOUQ</p>
          <h1 style={{ fontSize: 34, fontWeight: 400 }}>Let’s try again.</h1>
          <p>
            We couldn’t load this page. Please try again or return to the
            homepage.
          </p>
          <p lang="ar" dir="rtl">
            تعذّر تحميل هذه الصفحة. حاول مرّة أخرى أو عد إلى الصفحة الرئيسية.
          </p>
          <button
            onClick={reset}
            style={{
              minHeight: 48,
              padding: "12px 25px",
              background: "#173c2e",
              color: "white",
              border: 0,
              borderRadius: 2,
              fontSize: 16,
              cursor: "pointer",
            }}
          >
            Try again ·{" "}
            <span lang="ar" dir="rtl">
              حاول مجدّداً
            </span>
          </button>
          <nav
            aria-label="Homepages"
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 24,
              marginTop: 26,
            }}
          >
            <a href="/en" style={{ color: "inherit", padding: 10 }}>
              English homepage
            </a>
            <a
              href="/ar"
              lang="ar"
              dir="rtl"
              style={{ color: "inherit", padding: 10 }}
            >
              الرئيسية بالعربية
            </a>
          </nav>
        </main>
      </body>
    </html>
  );
}
