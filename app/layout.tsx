import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { doctorProfile } from "@/lib/content/doctor-profile";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400", "500", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Dr Ganesh — Specialist Gynaecologist",
  description:
    `Dr Ganeshananthan (Dr Ganesh) is a specialist gynaecologist with over 30 years of experience. Specialist women's health in ${doctorProfile.regionLabel}.`,
  openGraph: {
    title: "Dr Ganesh — Specialist Gynaecologist",
    description:
      `Compassionate, evidence-based women's health care in ${doctorProfile.regionLabel}.`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${plusJakarta.variable} h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
