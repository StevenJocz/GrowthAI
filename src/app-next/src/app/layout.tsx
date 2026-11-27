import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GrowthAI — Tu espacio de marketing",
  description: "Plataforma de marketing y contenido inteligente.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
