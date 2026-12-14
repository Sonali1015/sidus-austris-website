import type { Metadata } from "next";
import { SupportInfoPage } from "@/components/support/SupportInfoPage";
import { SHIPPING_PAGE } from "@/data/support";

export const metadata: Metadata = {
  title: "Shipping | Sidus Austris",
  description:
    "Get in touch with Sidus Austris for current shipping availability and delivery information.",
};

export default function ShippingPage() {
  return <SupportInfoPage content={SHIPPING_PAGE} />;
}
