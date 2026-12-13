import type { Metadata } from "next";
import MissingPage from "../../components/pages/MissingPage";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة | Zouhair.od",
  robots: { index: false, follow: true },
};

// Middleware renders this page with a 404 status, preserving the Arabic root
// document even before JavaScript loads.
export default function ArabicNotFoundPage() {
  return <MissingPage locale="ar" />;
}
