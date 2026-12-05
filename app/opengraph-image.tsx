import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const alt = "Himanshu Saini — DevOps, SRE & Platform Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          backgroundColor: "#0a0908",
          backgroundImage:
            "radial-gradient(ellipse 70% 45% at 6% -6%, rgba(201,165,106,0.18), transparent 55%), radial-gradient(ellipse 55% 40% at 100% 104%, rgba(45,212,191,0.12), transparent 52%)",
          padding: "72px 80px",
          border: "1px solid rgba(201,165,106,0.22)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              width: 64,
              height: 64,
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(201,165,106,0.5)",
              borderRadius: 8,
              color: "#c9a56a",
              fontSize: 30,
              fontWeight: 700,
              fontFamily: "serif",
            }}
          >
            HS
          </div>
          <div
            style={{
              display: "flex",
              color: "#8a8378",
              fontSize: 20,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
            }}
          >
            Platform · SRE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", width: 90, height: 2, backgroundColor: "#c9a56a" }} />
          <div
            style={{
              display: "flex",
              color: "#e9e2d6",
              fontSize: 76,
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              display: "flex",
              color: "#c9a56a",
              fontSize: 30,
              fontStyle: "italic",
              fontFamily: "serif",
            }}
          >
            DevOps · SRE · Platform Engineering
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#8a8378",
            fontSize: 19,
            letterSpacing: "0.06em",
          }}
        >
          <div style={{ display: "flex" }}>himanshusaini.online</div>
          <div style={{ display: "flex" }}>Axis Bank · WizCommerce</div>
        </div>
      </div>
    ),
    size,
  );
}
