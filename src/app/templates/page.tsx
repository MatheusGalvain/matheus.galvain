import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { TemplatesGallery } from "@/components/TemplatesGallery";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Templates · Matheus Galvain",
  description: "Templates de sites desenhados e programados por Matheus Galvain, cada um de um nicho e com um momento de scroll próprio.",
};

export default function TemplatesPage() {
  return (
    <>
      <Header base="/" />
      <main>
        <TemplatesGallery />
      </main>
      <Footer />
    </>
  );
}
