import type { Metadata } from "next";
import { serviceMetadata, YouScrollServicePage } from "@/components/youscroll-service-page";

export const metadata: Metadata = serviceMetadata("prime");

export default function PrimeVideoWatchPartyPage() {
  return <YouScrollServicePage id="prime" />;
}
