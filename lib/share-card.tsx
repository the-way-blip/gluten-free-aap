import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Sift — Gluten-free, made easy. Recipes, restaurants, and label checks.";

async function googleFont(family: string, weight: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&display=swap`,
      {
        headers: {
          // An older Safari UA makes Google return a truetype file ImageResponse can embed.
          "User-Agent":
            "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
        },
      },
    );
    if (!css.ok) return null;
    const text = await css.text();
    const match = text.match(/src: url\((https:[^)]+)\) format\('(opentype|truetype|woff)'\)/);
    if (!match) return null;
    const file = await fetch(match[1]);
    if (!file.ok) return null;
    return file.arrayBuffer();
  } catch {
    return null;
  }
}

/** 1200×630 share image in Sift's cream, leaf, and clay palette. */
export async function ShareCard() {
  const [display, sans, icon] = await Promise.all([
    googleFont("Fraunces", "600"),
    googleFont("Nunito", "700"),
    readFile(path.join(process.cwd(), "public/sift-icon.png")),
  ]);

  const fonts: { name: string; data: ArrayBuffer; weight: 600 | 700 }[] = [];
  if (display) fonts.push({ name: "Fraunces", data: display, weight: 600 });
  if (sans) fonts.push({ name: "Nunito", data: sans, weight: 700 });

  const iconSrc = `data:image/png;base64,${icon.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f7f1e6",
          padding: "68px 76px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -80,
            width: 420,
            height: 420,
            borderRadius: 420,
            backgroundColor: "rgba(120, 160, 110, 0.18)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -160,
            left: -100,
            width: 380,
            height: 380,
            borderRadius: 380,
            backgroundColor: "rgba(208, 130, 91, 0.16)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* Decorative app icon; the wordmark next to it is the accessible name. */}
          <img
            alt=""
            src={iconSrc}
            width={88}
            height={88}
            style={{ borderRadius: 22 }}
          />
          <div
            style={{
              fontFamily: "Nunito",
              fontSize: 36,
              fontWeight: 700,
              letterSpacing: 8,
              color: "#1f5638",
            }}
          >
            SIFT
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Fraunces",
              fontSize: 92,
              fontWeight: 600,
              lineHeight: 0.95,
              letterSpacing: -2,
              color: "#1f5638",
            }}
          >
            <span>Gluten-free,</span>
            <span style={{ color: "#a55435" }}>made easy.</span>
          </div>
          <div
            style={{
              fontFamily: "Nunito",
              fontSize: 32,
              fontWeight: 700,
              color: "#583a25",
              maxWidth: 860,
            }}
          >
            Recipes, restaurants, and label checks — tuned to how careful you need to be.
          </div>
        </div>

        <div style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: 999,
              backgroundColor: "#1f5638",
              color: "#f7f1e6",
              fontFamily: "Nunito",
              fontSize: 26,
              fontWeight: 700,
              padding: "14px 28px",
            }}
          >
            Free on iPhone · 7-day Premium trial
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
