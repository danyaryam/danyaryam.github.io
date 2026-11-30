import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://danyaryam.github.io"),
  title: "Dany Arya Maulana | Frontend & AI Engineer",
  description:
    "Portfolio Dany Arya Maulana — Frontend Engineer, Full-Stack Developer, dan AI/ML Engineer. Mengembangkan web interface modern, arsitektur aplikasi full-stack, dan model machine learning.",
  keywords: [
    "Dany Arya Maulana",
    "Frontend Engineer",
    "AI Engineer",
    "Full-Stack Developer",
    "React",
    "Next.js",
    "Politeknik Negeri Banyuwangi",
    "PsyScreening",
    "Dr. Aquatic",
  ],
  authors: [{ name: "Dany Arya Maulana" }],
  openGraph: {
    title: "Dany Arya Maulana | Frontend & AI Engineer",
    description:
      "Frontend Engineer, Full-Stack Developer & AI Engineer portfolio. Crafting high-performance digital experiences.",
    url: "https://danyaryam.github.io",
    siteName: "Dany Arya Maulana Portfolio",
    images: [
      {
        url: "/assets/images/dany.jpeg",
        width: 800,
        height: 800,
        alt: "Dany Arya Maulana",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${jetbrains.variable}`}>
      <body className="font-sans min-h-screen bg-phantom-850 text-moonlit-300 antialiased selection:bg-plasma/20 selection:text-plasma relative">
        {/* Ambient background glows with 60% Phantom + 10% Plasma Accent */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] rounded-full bg-plasma/5 blur-[120px]" />
          <div className="absolute top-[40%] right-[-5%] w-[600px] h-[600px] rounded-full bg-plasma/4 blur-[150px]" />
          <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-plasma/5 blur-[140px]" />
          <div className="absolute inset-0 bg-grid-pattern opacity-60" />
        </div>

        <div className="relative z-10 flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
