import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 24px",
        textAlign: "center",
        fontFamily: "var(--font-inter), sans-serif",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", fontWeight: 700, color: "#043570", marginBottom: "12px" }}>
        Page Not Found
      </h1>
      <p style={{ fontSize: "1.05rem", color: "#475569", marginBottom: "24px", maxWidth: "460px" }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        style={{
          background: "#043570",
          color: "#ffffff",
          padding: "12px 28px",
          borderRadius: "999px",
          textDecoration: "none",
          fontWeight: 600,
        }}
      >
        Back to Home
      </Link>
    </main>
  );
}
