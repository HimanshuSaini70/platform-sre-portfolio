import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const alt = "Himanshu Saini, DevOps and SRE engineer: I keep production quiet.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Same latency-trace motif as the hero, simplified.
const TRACE =
  "M0 270 L40 262 L80 278 L120 258 L160 274 L200 252 L240 276 L280 260 L320 270 L360 256 L400 274 L430 268 L452 100 L470 50 L488 62 L506 100 L530 240 L560 286 L600 282 L700 288 L800 283 L900 287 L1000 282 L1100 286 L1200 284";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f4f6f7",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{ position: "absolute", left: 0, top: 0 }}
        >
          <rect x="440" y="30" width="100" height="300" fill="rgba(217,72,15,0.10)" />
          <path d={TRACE} fill="none" stroke="#0a7a52" strokeWidth="5" strokeLinejoin="round" />
        </svg>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              width: 60,
              height: 60,
              borderRadius: 999,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#0e1a24",
              color: "#f4f6f7",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            HS
          </div>
          <div style={{ display: "flex", color: "#0e1a24", fontSize: 30, fontWeight: 600 }}>
            {profile.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              color: "#0e1a24",
              fontSize: 100,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            I keep production quiet.
          </div>
          <div style={{ display: "flex", marginTop: 22, color: "#52616d", fontSize: 32 }}>
            DevOps and SRE engineer at Axis Bank and WizCommerce
          </div>
        </div>
      </div>
    ),
    size,
  );
}
