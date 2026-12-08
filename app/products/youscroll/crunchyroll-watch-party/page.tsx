import type { Metadata } from "next";
import { serviceMetadata, YouScrollServicePage } from "@/components/youscroll-service-page";

export const metadata: Metadata = serviceMetadata("crunchyroll");

export default function CrunchyrollWatchPartyPage() {
  return <YouScrollServicePage id="crunchyroll" />;
}
