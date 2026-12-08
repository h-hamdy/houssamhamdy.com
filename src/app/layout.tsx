import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Container } from "@/components/layout/container";
import { SiteHeader } from "@/components/layout/site-header";
import { themeInitializationScript } from "@/config/theme";

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const editorial = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
});
const code = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-code",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: { default: "Houssam Hamdy", template: "%s | Houssam Hamdy" },
  description: "The personal website of Houssam Hamdy, a software engineer based in Morocco.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${body.variable} ${editorial.variable} ${code.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitializationScript }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="min-h-[60vh] pt-14 pb-12 sm:pt-20 sm:pb-16">
          <Container>{children}</Container>
        </main>
      </body>
    </html>
  );
}
