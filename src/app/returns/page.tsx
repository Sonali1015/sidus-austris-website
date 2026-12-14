import type { Metadata } from "next";
import { SupportInfoPage } from "@/components/support/SupportInfoPage";
import { RETURNS_PAGE } from "@/data/support";

export const metadata: Metadata = {
  title: "Returns | Sidus Austris",
  description:
    "Find out how to contact Sidus Austris about a return, refund, or exchange.",
};

export default function ReturnsPage() {
  return <SupportInfoPage content={RETURNS_PAGE} />;
}
