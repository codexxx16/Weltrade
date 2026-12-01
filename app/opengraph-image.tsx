import { ImageResponse } from "next/og";

export const alt = "Log in to your Weltrade account and get $500 — offer expires soon";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "radial-gradient(120% 90% at 50% -10%, #0A0E17 0%, #162A6E 100%)",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#2952E3",
              color: "#fff",
              fontSize: 40,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            W
          </div>
          <div style={{ color: "#fff", fontSize: 34, fontWeight: 600, letterSpacing: -0.5 }}>Weltrade</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              background: "#F58A2C",
              color: "#111111",
              borderRadius: 999,
              padding: "10px 24px",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            Offer expires soon
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 20 }}>
            <div style={{ color: "#fff", fontSize: 130, fontWeight: 800, letterSpacing: -4 }}>$500</div>
            <div style={{ color: "#9CA3AF", fontSize: 34 }}>referral bonus</div>
          </div>
          <div style={{ color: "#fff", fontSize: 40, lineHeight: 1.25, maxWidth: 900 }}>
            Log in to your Weltrade account with this referral link and claim $500.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ color: "#1DB974", fontSize: 26, fontWeight: 600 }}>weltrade.com · log in to claim</div>
          <div style={{ color: "#9CA3AF", fontSize: 22 }}>Trading involves risk</div>
        </div>
      </div>
    ),
    size,
  );
}
