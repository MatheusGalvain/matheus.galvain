import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { LangProvider } from "@/i18n/lang";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matheus Galvain · Tela Acesa",
  description: "Portfólio de Matheus Galvain, desenvolvedor front-end. React, Next.js e interfaces que parecem vivas.",
};

export const viewport: Viewport = { themeColor: "#000000", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`js ${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
