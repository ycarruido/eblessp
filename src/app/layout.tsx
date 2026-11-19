import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display, Great_Vibes } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
});

export const metadata: Metadata = {
  title: "Erikabless Perzonalizate | Personalizamos ideas, creamos recuerdos",
  description:
    "Sublimación y artículos personalizados en Miami. Camisetas con mensajes de fe, tumblers, tazas, gorras y regalos únicos hechos con amor.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${jakarta.variable} ${playfair.variable} ${greatVibes.variable} font-sans bg-[#FFFDFB] text-[#1F1F1F] antialiased selection:bg-[#E598A8]/30`}
      >
        {children}
      </body>
    </html>
  );
}
