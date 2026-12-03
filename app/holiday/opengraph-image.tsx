import { ImageResponse } from "next/og";

export const alt = "Gluten-free holiday recipes from Sift";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#f7f1e6",
        }}
      >
        <div style={{ height: 18, width: "100%", backgroundColor: "#266c44" }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flexGrow: 1,
            padding: "64px 72px 72px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 22,
                letterSpacing: 3,
                color: "#266c44",
                fontWeight: 700,
              }}
            >
              SIFT · GLUTEN-FREE HOLIDAYS
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 28,
                fontSize: 62,
                lineHeight: 1.05,
                color: "#583a25",
                fontWeight: 700,
                maxWidth: 980,
              }}
            >
              Sad you can&apos;t have that favorite Christmas dessert?
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#80552c" }}>
            Sift turns any recipe gluten-free. eatsift.app/holiday
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
