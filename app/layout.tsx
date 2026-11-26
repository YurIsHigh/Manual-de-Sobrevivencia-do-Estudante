import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "BoraAli • Universidade CEUMA — Campus Renascença",
  description:
    "BoraAli: seu guia mobile-first na Universidade CEUMA (Campus Renascença). Localize setores, salas, horários e rotas em tempo real.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-[#F8FAFC] dark:bg-[#070D19] text-[#0A2463] dark:text-slate-100">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
