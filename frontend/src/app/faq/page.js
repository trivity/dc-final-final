import FaqPageContent from "@/components/pages/FaqPageContent";

export const metadata = {
  title: "FAQ | Air Conditioning Questions Answered | DG Air Southwest",
  description:
    "Find answers to common air conditioning questions. Learn about AC installation, repairs, maintenance, system sizing, and more from DG Air Southwest in Bunbury WA.",
  alternates: { canonical: "https://dgairsouthwest.com.au/faq" },
};

export default function FaqPage() {
  return <FaqPageContent />;
}
