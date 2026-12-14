import { youScrollMarketing } from "./youscroll-marketing";

const { free, pro } = youScrollMarketing.capacity;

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
  /** Search snippet; facts only from this file and `youScrollMarketing`. */
  description: string;
  notes: readonly string[];
  /** Questions only this service raises, answered from the public docs. */
  faqs: readonly { question: string; answer: string }[];
}

export const youScrollServices = [
  {
    id: "youtube",
    name: "YouTube",
    slug: "youtube-watch-party",
    site: "youtube.com",
    title: "YouTube Watch Party: Watch Together in Sync — YouScroll",
    open: "Open any video on youtube.com.",
    lead: "Watch YouTube videos with friends, in sync, with chat and reactions beside the video.",
    description: `Watch YouTube together in sync, with comments, Up Next and Picture-in-Picture tools included. Host ${free} free; Pro adds rooms of ${pro} and voice.`,
    notes: [
      "YouScroll’s free YouTube tools come along: comments beside the video, Up Next, Play and Picture-in-Picture.",
      "If you list your room, its card in Rooms can show the video’s title and thumbnail, which come from YouTube.",
      "Face effects stay solo. Face detection runs on your own device and stops while you watch with others.",
    ],
    faqs: [
      { question: "Why did the comments panel disappear?", answer: "It steps aside in theater mode, fullscreen and windows narrower than 1025 pixels, so return to normal view or widen the window. Live streams, premieres, chat replays and videos with comments turned off have no comments panel." },
      { question: "Can people browsing Rooms see what we’re watching?", answer: "Only if you list your room. A listed YouTube room’s card can show the video’s title and thumbnail, which come from YouTube. Unlisted rooms are joined by code or link." },
    ],
  },
  {
    id: "netflix",
    name: "Netflix",
    slug: "netflix-watch-party",
    site: "netflix.com",
    title: "Netflix Watch Party: Watch Together in Sync — YouScroll",
    open: "Open a movie or episode on netflix.com and press play.",
    lead: "Watch Netflix with friends, in sync, with chat, doodles and reactions over the picture.",
    description: `Watch Netflix in sync with friends, with chat, doodles and reactions over the picture. Host ${free} free; Pro adds rooms of ${pro} and voice.`,
    notes: [
      "Everyone plays the title through their own Netflix account.",
      "The YouScroll bar floats over the page. Over a playing title or in fullscreen it fades after 2.5 seconds; move the pointer to bring it back.",
      "Listed rooms show “Netflix”, not the title or its artwork.",
    ],
    faqs: [
      { question: "Where did the YouScroll bar go?", answer: "Over a playing title or in fullscreen, the bar fades after 2.5 seconds so it stays out of the picture. Move the pointer and it comes back, where you left it." },
      { question: "Will people browsing Rooms see which title we’re watching?", answer: "No. Hosts choose whether to list a party, and a listed Netflix room shows “Netflix”, not the title or its artwork." },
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
    description: `Start a Prime Video watch party on primevideo.com with synced playback, chat and reactions. Host ${free} free; Pro adds rooms of ${pro} and voice.`,
    notes: [
      "YouScroll works on Prime Video’s own site, primevideo.com.",
      "If YouScroll can’t tell which episode is playing, you can still chat and join voice. Playback sync and listing in Rooms need a recognized title.",
      "Trailers don’t count as a title, so start the party from the movie or episode itself.",
    ],
    faqs: [
      { question: "What if YouScroll can’t tell which episode is playing?", answer: "YouScroll matches the episode shown in the player against the episode list on the page; that information stays on your device. If it still can’t identify the title, chat and voice keep working, but playback sync and listing in Rooms pause until it can." },
      { question: "Why won’t a trailer start a party?", answer: "A party follows a movie or episode, and trailers don’t count as a title. Open the movie or episode itself on primevideo.com, then start the party." },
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
    description: `Host a JioHotstar watch party on hotstar.com/in with synced playback, chat and reactions. Host ${free} free; Pro adds rooms of ${pro} and voice.`,
    notes: [
      "YouScroll works on JioHotstar’s India site, hotstar.com/in.",
      "If YouScroll can’t tell which episode is playing, you can still chat and join voice. Playback sync and listing in Rooms need a recognized title.",
      "Everyone needs their own JioHotstar access to the title.",
    ],
    faqs: [
      { question: "Which JioHotstar site does YouScroll work on?", answer: "JioHotstar’s India site, hotstar.com/in, in Chrome or Microsoft Edge on a computer. Everyone in the party needs their own JioHotstar access to the title." },
      { question: "What if YouScroll can’t tell which episode is playing?", answer: "You can still chat and, when the host turns it on, join voice. Playback sync and listing in Rooms need a recognized title, so start the party from the episode itself." },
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
    description: `Watch Crunchyroll episodes together in sync. Hosting up to ${free} is part of the free plan; Pro adds rooms of ${pro} and voice.`,
    notes: [
      "Parties follow episodes. A series page or a trailer isn’t a title, so start from the episode itself.",
      "Crunchyroll in any of its site languages works.",
      "Hosting a Crunchyroll party is part of YouScroll Free.",
    ],
    faqs: [
      { question: "Do I need to pay YouScroll to host a Crunchyroll party?", answer: `No. Hosting a Crunchyroll room of ${free}, you included, is part of YouScroll Free. Each person still watches through their own Crunchyroll access.` },
      { question: "Does it work if my Crunchyroll is in another language?", answer: "Yes. YouScroll works with Crunchyroll in any of its site languages. Start the party from an episode, not a series page or trailer." },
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
