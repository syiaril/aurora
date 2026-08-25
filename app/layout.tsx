import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/providers/AppProviders";
import { AnimatedBackgroundClient } from "@/components/background/AnimatedBackgroundClient";
import { AudioToggle } from "@/components/common/AudioToggle";
import { FloatingNav } from "@/components/navigation/FloatingNav";
import { LoadingScreen } from "@/features/loading";
import { IntroScene } from "@/features/intro";
import { ExperienceGate } from "@/components/layout/ExperienceGate";
import { AppLayout } from "@/components/layout/Wrappers";
import { APP_SETTINGS } from "@/constants";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: APP_SETTINGS.title,
  description: APP_SETTINGS.description,
  keywords: ["anniversary", "birthday", "gift", "memories", "digital storybook"],
  authors: [{ name: "Project Aurora" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#09090B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} dark h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#09090B] text-white selection:bg-[#FF4D8D]/30 selection:text-white">
        <AppProviders>
          {/* Overlays — rendered above everything, phase-gated internally */}
          <LoadingScreen />
          <IntroScene />

          {/* Main experience content — only mounts when phase === 'experience' */}
          <ExperienceGate>
            <AnimatedBackgroundClient />
            <AudioToggle />
            <FloatingNav />
            <AppLayout>
              {children}
            </AppLayout>
          </ExperienceGate>
        </AppProviders>
      </body>
    </html>
  );
}
