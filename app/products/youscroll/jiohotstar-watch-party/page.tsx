import type { Metadata } from "next";
import { serviceMetadata, YouScrollServicePage } from "@/components/youscroll-service-page";

export const metadata: Metadata = serviceMetadata("hotstar");

export default function JiohotstarWatchPartyPage() {
  return <YouScrollServicePage id="hotstar" />;
}
