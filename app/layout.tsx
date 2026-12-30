import type { Metadata, Viewport } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { SiftProvider } from "@/lib/store";
import { Nav } from "@/components/Nav";
import { CloudSync } from "@/components/CloudSync";
import { CLERK_ENABLED } from "@/lib/cloud-config";
import { PremiumProvider } from "@/components/PremiumProvider";
import { PaywallModal } from "@/components/PaywallModal";
import { PremiumBar } from "@/components/PremiumBar";
import { NotificationScheduler } from "@/components/NotificationScheduler";
import { MetaPixel } from "@/components/MetaPixel";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { DeepLinks } from "@/components/DeepLinks";
import { ReviewPrompt } from "@/components/ReviewPrompt";
import { APP_STORE_ID, APPLE_PROVIDER_TOKEN } from "@/lib/app-store";

const SITE_TITLE = "Sift — Eat gluten-free with ease";
const SITE_DESCRIPTION =
  "Personalized gluten-free recipes, pantry-based meal ideas, smart shopping lists, and restaurant ordering guides tailored to how strict you need to be.";

export const metadata: Metadata = {
  metadataBase: new URL("https://eatsift.app"),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  manifest: "/manifest.webmanifest",
  applicationName: "Sift",
  openGraph: {
    type: "website",
    siteName: "Sift",
    locale: "en_US",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  // Safari Smart App Banner with campaign data so banner installs are attributed too.
  other: {
    "apple-itunes-app": APPLE_PROVIDER_TOKEN
      ? `app-id=${APP_STORE_ID}, affiliate-data=pt=${APPLE_PROVIDER_TOKEN}&ct=smart-banner`
      : `app-id=${APP_STORE_ID}`,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Sift",
  },
};

export const viewport: Viewport = {
  themeColor: "#368856",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const body = (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Nunito:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <ReviewPrompt />
        <MetaPixel />
        <GoogleAnalytics />
        <DeepLinks />
        <SiftProvider>
          <PremiumProvider>
            {CLERK_ENABLED && <CloudSync />}
            <div className="mx-auto min-h-screen max-w-md pb-36 shadow-xl sm:my-0 sm:min-h-screen">
              {children}
            </div>
            <Nav />
            <PremiumBar />
            <NotificationScheduler />
            <PaywallModal />
          </PremiumProvider>
        </SiftProvider>
      </body>
    </html>
  );

  // Only wrap in ClerkProvider when configured, so an unkeyed build/deploy
  // behaves exactly like the original local-only app.
  if (CLERK_ENABLED) {
    return <ClerkProvider>{body}</ClerkProvider>;
  }
  return body;
}
