import type { Metadata } from "next";
import { serviceMetadata, YouScrollServicePage } from "@/components/youscroll-service-page";

export const metadata: Metadata = serviceMetadata("youtube");

export default function YoutubeWatchPartyPage() {
  return <YouScrollServicePage id="youtube" />;
}
