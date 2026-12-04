import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Geist_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { AuthKitProvider } from "@workos-inc/authkit-nextjs/components";

import { AppShell } from "@/components/app-shell";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const SEED_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem("eapp_color_seed");if(s==="zamrud"||s==="terakota"||s==="nilakandi"||s==="soga"){document.documentElement.dataset.seed=s;}}catch(e){}})();`;

export const metadata: Metadata = {
  title: "EduAdmin Pro Premium",
  description:
    "Platform administrasi sekolah untuk Guru dan Satuan Pendidikan di Indonesia.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F2" },
    { media: "(prefers-color-scheme: dark)", color: "#121714" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" dir="ltr" suppressHydrationWarning className={`${bricolage.variable} ${jakarta.variable} ${geistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SEED_INIT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <AuthKitProvider>
            <AppShell>{children}</AppShell>
          </AuthKitProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
