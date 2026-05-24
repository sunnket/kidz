import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: "Sanket Kumar Sharma — AI/ML Developer & Full Stack Engineer",
  description: "Building intelligence into everything. Explore the portfolio of Sanket Kumar Sharma — AI/ML developer, product builder, and full-stack engineer.",
  openGraph: {
    title: "Sanket Kumar Sharma — AI/ML Developer & Full Stack Engineer",
    description: "Building intelligence into everything. Explore the portfolio of Sanket Kumar Sharma.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanket Kumar Sharma — AI/ML Developer & Full Stack Engineer",
    description: "Building intelligence into everything. Explore the portfolio of Sanket Kumar Sharma.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full select-none">
      <body className={`${jetbrainsMono.variable} font-mono bg-[#0a0a0a] min-h-full flex flex-col antialiased`}>
        {children}
      </body>
    </html>
  );
}
