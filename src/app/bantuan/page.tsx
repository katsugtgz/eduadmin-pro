import type { Metadata } from "next";

import { HalamanBantuan } from "@/components/bantuan/halaman-bantuan";

export const metadata: Metadata = {
  title: "Bantuan",
  description: "Pusat bantuan EduAdmin Pro Premium.",
};

export default function BantuanPage() {
  return <HalamanBantuan />;
}
