import { ImageResponse } from "next/og";
import { unitPath } from "./glasses";
import { SITE } from "./site";

export const ogSize = { width: 1200, height: 630 };

export function ogImage(eyebrow: string, title: string) {
  const size = title.length > 60 ? 62 : title.length > 38 ? 74 : 92;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 34,
          background: "#fff9f1",
          color: "#181818",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "46px 54px",
            border: "4px solid #181818",
            borderRadius: 34,
            background: "#ffe3f0",
            boxShadow: "14px 14px 0 #181818",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                fontSize: 30,
                padding: "10px 28px",
                border: "4px solid #181818",
                borderRadius: 999,
                background: "#ffe66d",
                transform: "rotate(-2deg)",
              }}
            >
              {eyebrow}
            </div>
            <svg width="220" height="110" viewBox="-110 -55 220 110">
              <path d={unitPath(0, 0, 200)} fill="#ff2d8d" stroke="#181818" strokeWidth="5" />
            </svg>
          </div>
          <div style={{ display: "flex", fontSize: size, lineHeight: 1.06, letterSpacing: -2, maxWidth: 1000 }}>{title}</div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
            <div style={{ display: "flex" }}>{SITE.name}</div>
            <div style={{ display: "flex", color: "#253fc7" }}>Working with clients worldwide</div>
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
