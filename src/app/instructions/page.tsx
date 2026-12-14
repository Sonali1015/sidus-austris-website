import type { Metadata } from "next";
import { SupportInfoPage } from "@/components/support/SupportInfoPage";
import { INSTRUCTIONS_PAGE } from "@/data/support";

export const metadata: Metadata = {
  title: "Watch Instructions | Sidus Austris",
  description:
    "Read general care guidance and learn where to get model-specific instructions for Sidus Austris watches.",
};

export default function InstructionsPage() {
  return <SupportInfoPage content={INSTRUCTIONS_PAGE} />;
}
