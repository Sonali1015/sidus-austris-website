import type { Metadata } from "next";
import { SupportInfoPage } from "@/components/support/SupportInfoPage";
import { WARRANTY_PAGE } from "@/data/support";

export const metadata: Metadata = {
  title: "Warranty | Sidus Austris",
  description:
    "Learn how to contact Sidus Austris to ask about timepiece warranty coverage and service.",
};

export default function WarrantyPage() {
  return <SupportInfoPage content={WARRANTY_PAGE} layout="warranty" />;
}
