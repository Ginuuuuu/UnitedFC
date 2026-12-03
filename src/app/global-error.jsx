"use client";

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          backgroundColor: "#0B0B0C",
          color: "#FFFFFF",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "2rem",
        }}
      >
        <div style={{ maxWidth: "46rem", marginInline: "auto", width: "100%" }}>
          <p
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#C79A72",
            }}
          >
            CRITICAL STOPPAGE • FULL-TIME RESET
          </p>
          <h1
            style={{
              marginTop: "1rem",
              fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
              fontWeight: 800,
              lineHeight: 0.9,
              textTransform: "uppercase",
            }}
          >
            PITCH BLACKOUT.
          </h1>
          <p
            style={{
              marginTop: "1.25rem",
              color: "#A6A1A3",
              lineHeight: 1.6,
              fontSize: "1.05rem",
            }}
          >
            The application shell hit an unexpected fault. Tap reload below to bring floodlights
            back online.
          </p>
          {error?.digest ? (
            <p style={{ marginTop: "0.75rem", color: "#A6A1A3", fontSize: "0.8rem" }}>
              Digest: {error.digest}
            </p>
          ) : null}
          <button
            type="button"
            onClick={() => reset()}
            style={{
              marginTop: "2rem",
              padding: "0.9rem 1.8rem",
              borderRadius: "9999px",
              border: "none",
              backgroundColor: "#5A0008",
              color: "#FFFFFF",
              fontWeight: 700,
              fontSize: "0.85rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            Reload Club App
          </button>
        </div>
      </body>
    </html>
  );
}
