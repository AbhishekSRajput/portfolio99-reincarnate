import type { Metadata } from "next";
import { serviceMetadata, YouScrollServicePage } from "@/components/youscroll-service-page";

export const metadata: Metadata = serviceMetadata("netflix");

export default function NetflixWatchPartyPage() {
  return <YouScrollServicePage id="netflix" />;
}
