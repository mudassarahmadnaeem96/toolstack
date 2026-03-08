import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { CustomThemeProvider } from "@/components/custom-theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { promises as fs } from 'fs';
import path from 'path';

export async function generateMetadata(): Promise<Metadata> {
  let title = "ToolStack – Free Browser Tools for Everyone";
  let description = "Fast, private, and free tools that run directly in your browser. JSON formatter, image compressor, CSV to JSON and more.";
  let ogImage = "";
  let twitterCard = "summary_large_image";
  let canonicalBase = "https://toolstack.dev";

  try {
    const seoDbPath = path.join(process.cwd(), "data", "seo.json");
    const data = await fs.readFile(seoDbPath, "utf-8");
    const seo = JSON.parse(data);
    if (seo.title) title = seo.title;
    if (seo.description) description = seo.description;
    if (seo.ogImage) ogImage = seo.ogImage;
    if (seo.twitterCard) twitterCard = seo.twitterCard;
    if (seo.canonicalBase) canonicalBase = seo.canonicalBase;
  } catch (e) {
    // silently fallback to defaults
  }

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: ogImage ? [ogImage] : [],
    },
    twitter: {
      card: twitterCard as any,
    },
    alternates: {
      canonical: canonicalBase,
    }
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <CustomThemeProvider>
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </CustomThemeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
