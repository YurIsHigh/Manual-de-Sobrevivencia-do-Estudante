import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Manual de Sobrevivência do Estudante - Universidade CEUMA",
  description:
    "Guia interativo do campus CEUMA para calouros: localize setores, horários de atendimento, eventos e rotas em tempo real.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-[#F8FAFC] dark:bg-[#090E1A] text-[#0F2C59] dark:text-slate-100">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
