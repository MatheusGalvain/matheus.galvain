import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { CvPage } from "@/components/CvPage";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Currículo · Matheus Galvain",
  description: "Currículo de Matheus Galvain, desenvolvedor full stack com foco em front-end, em português e em inglês. Abra ou baixe o PDF.",
};

export default function CurriculoPage() {
  return (
    <>
      <Header base="/" />
      <main>
        <CvPage />
      </main>
      <Footer />
    </>
  );
}
