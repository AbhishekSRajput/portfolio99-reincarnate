import { youScrollMarketing } from "./youscroll-marketing";

/**
 * One public "<service> watch party" page per supported service. Every note here
 * comes from the extension's public README, ISSUES and site rules (src/sites/);
 * check them there before changing a claim. Keyed by `youScrollMarketing.platforms` ids.
 */
export interface YouScrollService {
  id: string;
  name: string;
  /** Page segment, served at youscroll.codecube99.com/<slug>/. */
  slug: string;
  site: string;
  title: string;
  /** What to open in step two of starting a party. */
  open: string;
  lead: string;
  notes: readonly string[];
}

export const youScrollServices = [
  {
    id: "youtube",
    name: "YouTube",
    slug: "youtube-watch-party",
    site: "youtube.com",
    title: "YouTube Watch Party: Watch YouTube Together in Sync — YouScroll",
    open: "Open any video on youtube.com.",
    lead: "Watch YouTube videos with friends, in sync, with chat and reactions beside the video.",
    notes: [
      "YouScroll’s free YouTube tools come along: comments beside the video, Up Next, Play and Picture-in-Picture.",
      "If you list your room, its card in Rooms can show the video’s title and thumbnail, which come from YouTube.",
      "Face effects stay solo. Face detection runs on your own device and stops while you watch with others.",
    ],
  },
  {
    id: "netflix",
    name: "Netflix",
    slug: "netflix-watch-party",
    site: "netflix.com",
    title: "Netflix Watch Party: Watch Netflix Together in Sync — YouScroll",
    open: "Open a movie or episode on netflix.com and press play.",
    lead: "Watch Netflix with friends, in sync, with chat, doodles and reactions over the picture.",
    notes: [
      "Everyone plays the title through their own Netflix account.",
      "The YouScroll bar floats over the page. Over a playing title or in fullscreen it fades after 2.5 seconds; move the pointer to bring it back.",
      "Listed rooms show “Netflix”, not the title or its artwork.",
    ],
  },
  {
    id: "prime",
    name: "Prime Video",
    slug: "prime-video-watch-party",
    site: "primevideo.com",
    title: "Prime Video Watch Party: Watch Together in Sync — YouScroll",
    open: "Open a movie or episode on primevideo.com.",
    lead: "Watch Prime Video with friends, in sync, with chat, doodles and reactions over the picture.",
    notes: [
      "YouScroll works on Prime Video’s own site, primevideo.com.",
      "If YouScroll can’t tell which episode is playing, you can still chat and join voice. Playback sync and listing in Rooms need a recognized title.",
      "Trailers don’t count as a title, so start the party from the movie or episode itself.",
    ],
  },
  {
    id: "hotstar",
    name: "JioHotstar",
    slug: "jiohotstar-watch-party",
    site: "hotstar.com",
    title: "JioHotstar Watch Party: Watch Together in Sync — YouScroll",
    open: "Open a movie or episode on hotstar.com.",
    lead: "Watch JioHotstar with friends, in sync, with chat, doodles and reactions over the picture.",
    notes: [
      "YouScroll works on JioHotstar’s India site, hotstar.com/in.",
      "If YouScroll can’t tell which episode is playing, you can still chat and join voice. Playback sync and listing in Rooms need a recognized title.",
      "Everyone needs their own JioHotstar access to the title.",
    ],
  },
  {
    id: "crunchyroll",
    name: "Crunchyroll",
    slug: "crunchyroll-watch-party",
    site: "crunchyroll.com",
    title: "Crunchyroll Watch Party: Watch Anime Together — YouScroll",
    open: "Open an episode on crunchyroll.com.",
    lead: "Watch anime on Crunchyroll with friends, in sync, with chat, doodles and reactions over the picture.",
    notes: [
      "Parties follow episodes. A series page or a trailer isn’t a title, so start from the episode itself.",
      "Crunchyroll in any of its site languages works.",
      "Hosting a Crunchyroll party is part of YouScroll Free.",
    ],
  },
] as const satisfies readonly YouScrollService[];

export type YouScrollServiceId = (typeof youScrollServices)[number]["id"];
export type YouScrollServiceSlug = (typeof youScrollServices)[number]["slug"];

/** Every service page exists only for a service the marketing data lists. */
const listed = new Set(youScrollMarketing.platforms.map((platform) => platform.id));
for (const service of youScrollServices) {
  if (!listed.has(service.id)) throw new Error(`${service.name} has a page but is not a listed platform`);
}

export function youScrollService(id: YouScrollServiceId) {
  return youScrollServices.find((service) => service.id === id)!;
}

/** The service page for a marketing platform id, if it has one. */
export function serviceSlugFor(platformId: string): YouScrollServiceSlug | undefined {
  return youScrollServices.find((service) => service.id === platformId)?.slug;
}
