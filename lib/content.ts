import { youScrollMarketing } from "./youscroll-marketing";

export const profile = {
  brand: "codecube99",
  displayName: "CodeCube99",
  /** The seller's legal name, as Paddle's seller verification requires in YouScroll's terms. */
  legalName: "Abhishek Singh",
  tagline: "Big picture. Every little detail.",
  shareDescription: "Software, design & independent products.",
  description:
    "Software generalist and independent builder. Thoughtful software, useful browser extensions, and an obsessive eye for the details.",
  email: "codecube99@gmail.com",
  github: "https://github.com/AbhishekSRajput",
} as const;

/** Where each product's support, privacy and billing mail goes. */
export const productEmail = {
  pixelghost: "support@codecube99.com",
  youscroll: "support@codecube99.com",
} as const;

export const projects = [
  {
    slug: "pixelghost",
    name: "PixelGhost",
    year: "2026",
    category: "DESIGN ENGINEERING",
    description:
      "The gap between your design and your build? Make it visible. A precision overlay and inspection toolkit for any webpage.",
    tagline: "Every pixel. Accounted for.",
    detail:
      "Drop a design mockup over your live page and see exactly where spacing, type, alignment, and color drift. Inspect and adjust without breaking your flow.",
    tags: ["Visual QA", "Design tools"],
    visualCaption: "THE DETAILS MAKE THE DIFFERENCE.",
    storeUrl:
      "https://chromewebstore.google.com/detail/mepnnfhnajemjfmokolghpdmljeakkfg?utm_source=portfolio",
    // The ID at the end finds the listing. Another publisher's "PixelGhost" is on Edge too.
    edgeStoreUrl:
      "https://microsoftedge.microsoft.com/addons/detail/pixelghost-pixel-perfec/mghoikoajblehekgbmmggnigbnmmddlg",
    sourceUrl: null,
    features: [
      {
        title: "See the difference",
        description:
          "Place your mockup directly over the page. Adjust its opacity and position to compare the intended design with the implementation.",
      },
      {
        title: "Inspect in context",
        description:
          "Check spacing, typography, and color without leaving the page you’re working on.",
      },
      {
        title: "Stay in control",
        description:
          "Use the extension without an account or a paid tier. The complete toolkit is free.",
      },
    ],
  },
  {
    slug: "youscroll",
    name: "YouScroll",
    year: "2025",
    category: "EVERYDAY UTILITY",
    description: youScrollMarketing.release.socialAvailable
      ? `Host ${youScrollMarketing.capacity.free} for free on YouTube, Netflix, Prime Video, JioHotstar and Crunchyroll. Pro adds rooms of ${youScrollMarketing.capacity.pro} and voice.`
      : "Keep YouTube comments beside the video and play with local doodles, GIFs and throws. Preview watch parties and voice with YouScroll.",
    tagline: "Your people. Your watch party.",
    detail: `Keep comments beside your YouTube video and make the moment your own with local Play tools. ${youScrollMarketing.release.notice}`,
    tags: ["YouTube", "Play together"],
    visualCaption: "WATCH. CHAT. PLAY TOGETHER.",
    storeUrl:
      youScrollMarketing.installUrl,
    edgeStoreUrl: youScrollMarketing.edgeInstallUrl,
    sourceUrl: null,
    features: [
      {
        title: "Keep the video in view",
        description:
          "Explore the surrounding conversation without scrolling the video off the screen.",
      },
      {
        title: "Give comments their own space",
        description:
          "Read the discussion in an independent scroll region while the rest of the page stays put.",
      },
      {
        title: "Browse what’s next",
        description:
          "Move through Up Next independently. Find the next video without losing your place.",
      },
    ],
  },
] as const;

/** A run of headline text. Objects add the serif italic, accent, dimmed, or
 *  underlined (swoosh) treatments used across the product pages. */
export type Phrase =
  | string
  | {
      readonly text: string;
      readonly serif?: boolean;
      readonly accent?: boolean;
      readonly dim?: boolean;
      readonly swoosh?: boolean;
    };
/** Each inner array renders as one line of a heading. */
export type Headline = readonly (readonly Phrase[])[];

export type IconName =
  | "layers"
  | "camera"
  | "ruler"
  | "devices"
  | "search"
  | "folder"
  | "shield"
  | "browser"
  | "keyboard"
  | "pipette"
  | "inspect"
  | "selector"
  | "image"
  | "eye"
  | "stack"
  | "panel"
  | "tabs"
  | "pip"
  | "terminal";

type LinkTarget = { readonly label: string; readonly href: string };
type Term = { readonly term: string; readonly text: string };
/** Small print that may include keyboard keys between its two halves. */
export type KeyNote = {
  readonly before?: string;
  readonly keys?: readonly string[];
  readonly after?: string;
};

export type ProductChapter = {
  readonly id: string;
  readonly icon: IconName;
  readonly kicker: string;
  readonly title: string;
  readonly tagline: string;
  readonly description?: string;
  readonly points?: readonly string[];
  readonly terms?: readonly Term[];
  readonly termsLayout?: "stack" | "grid";
  readonly footnote?: KeyNote;
  /** A supplied store image, the drawn capture diagram, or no visual. */
  readonly visual?:
    | {
        readonly kind: "image";
        readonly src: string;
        readonly alt: string;
        readonly width: number;
        readonly height: number;
      }
    | { readonly kind: "capture" };
  readonly wide?: boolean;
};

export type ProductSupport = {
  readonly repo: {
    readonly owner: string;
    readonly name: string;
    readonly issuesUrl: string;
    readonly newIssueUrl: string;
  };
  readonly intro: { readonly strong: string; readonly body: string };
  readonly steps: readonly {
    readonly title: string;
    readonly text: string;
    readonly link?: "issues" | "new";
  }[];
  readonly checks: {
    readonly title: Headline;
    readonly lede: string;
    readonly ledeStrong: string;
    readonly items: readonly {
      readonly icon: IconName;
      readonly title: string;
      readonly text: string;
      readonly link?: LinkTarget;
    }[];
  };
  readonly include: readonly string[];
  /** Lines of a Markdown outline visitors can paste into a new issue. */
  readonly template: readonly string[];
  readonly privacy: {
    readonly keepOut: string;
    readonly emailFor: string;
    readonly note?: string;
  };
  readonly faq: readonly { readonly question: string; readonly answer: string }[];
};

export type ProductNotices = {
  readonly intro: string;
  readonly introStrong: string;
  readonly note?: string;
  readonly groups: readonly {
    readonly title: string;
    readonly note?: string;
    readonly packages: readonly {
      readonly name: string;
      readonly version: string;
      readonly license: string;
      readonly role?: string;
      readonly source: string;
      readonly sourceLabel: string;
    }[];
  }[];
  readonly licenses: readonly {
    readonly name: string;
    readonly appliesTo: string;
    readonly copyrights: readonly string[];
    readonly paragraphs: readonly string[];
  }[];
  readonly own: string;
};

export type ProductGuide = {
  readonly logo: string;
  readonly label: string;
  readonly hasGuide: boolean;
  /** A pricing page exists at `/products/<slug>/pricing/`. */
  readonly hasPricing: boolean;
  readonly nextLine: string;
  readonly hero: {
    readonly meta: { readonly accent: string; readonly text: string };
    readonly eyebrow: string;
    readonly title: Headline;
    readonly lead: string;
    readonly body: string;
    readonly secondary: LinkTarget;
    readonly image: {
      readonly src: string;
      readonly alt: string;
      readonly position: string;
      readonly caption: string;
      readonly credit: string;
    };
    readonly note: KeyNote;
    readonly motto: string;
  };
  readonly overview: {
    readonly eyebrow: string;
    readonly title: Headline;
    readonly lede: string;
    readonly ledeStrong: string;
    readonly facts: readonly {
      readonly value: string;
      readonly label: string;
      readonly detail: string;
      readonly accent?: boolean;
    }[];
  };
  readonly chapters: {
    readonly eyebrow: string;
    readonly title: Headline;
    readonly link?: LinkTarget;
    readonly items: readonly ProductChapter[];
  };
  readonly paper: {
    readonly eyebrow: string;
    readonly title: Headline;
    readonly lede: string;
    readonly ledeStrong: string;
    readonly card: {
      readonly icon: IconName;
      readonly title: string;
      readonly body: string;
      readonly fine: string;
      readonly link: LinkTarget;
    };
    readonly terms: readonly Term[];
  };
  readonly closer:
    | {
        readonly kind: "keyboard";
        readonly eyebrow: string;
        readonly title: Headline;
        readonly lede: string;
        readonly shortcuts: readonly {
          readonly hold?: boolean;
          readonly keys: readonly string[];
          readonly action: string;
          readonly when: string;
        }[];
        readonly link: LinkTarget;
        readonly notesTitle: string;
        readonly notes: readonly { readonly lead: string; readonly text: string }[];
      }
    | {
        readonly kind: "cards";
        readonly eyebrow: string;
        readonly title: Headline;
        readonly lede: string;
        readonly ledeStrong: string;
        readonly cards: readonly { readonly title: string; readonly text: string }[];
      };
  readonly docs: {
    readonly lede: string;
    readonly ledeStrong: string;
    readonly items: readonly {
      readonly label: string;
      readonly title: string;
      readonly text: string;
      readonly href: string;
    }[];
  };
  readonly cta: {
    readonly eyebrow: string;
    readonly title: Headline;
    readonly text: string;
    readonly secondary?: LinkTarget;
  };
  readonly support: ProductSupport;
  readonly notices: ProductNotices;
};

const MIT_TEXT = [
  'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:',
  "The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.",
  'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.',
] as const;
const ISC_TEXT = [
  "Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.",
  'THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.',
] as const;
const LUCIDE_COPYRIGHT =
  "Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.";

// Product homes, support, and notices. Sources: pixelghost-publicdocs/ and,
// for YouScroll 1.0, the extension repository's docs/public-docs/ (README,
// ISSUES, THIRD_PARTY_NOTICES) and store-assets/ screenshots. Watch parties
// and pricing follow the extension's public docs and shared release stage.
// Preview demonstrations do not establish a live deployment.
export const productGuides: Record<"pixelghost" | "youscroll", ProductGuide> = {
  pixelghost: {
    logo: "/products/pixelghost/logo.png",
    label: "Browser extension · Chrome & Edge",
    hasGuide: true,
    hasPricing: false,
    nextLine: "Small details. Better page reviews.",
    hero: {
      meta: { accent: "Free", text: "No account · No paid tier · No trial" },
      eyebrow: "Pixel-perfect design overlay, screenshots & visual QA",
      title: [
        ["Small details."],
        ["Better ", { text: "page", serif: true }],
        [{ text: "reviews.", accent: true, swoosh: true }],
      ],
      lead: "PixelGhost brings visual comparison, screenshots and page inspection into one free browser toolkit.",
      body: "Place your mockup over the live page to spot differences in spacing, color and alignment.",
      secondary: { label: "Read the tools guide", href: "/products/pixelghost/guide/" },
      image: {
        src: "/products/pixelghost/store-promo.png",
        alt: "The PixelGhost ghost holding a magnifying glass over two overlapping interface cards.",
        position: "84% 50%",
        caption: "Your design. On the real page.",
        credit: "Store artwork",
      },
      note: { before: "Show or hide the widget", keys: ["Alt", "Shift", "G"] },
      motto: "Compare ↔ Capture ↔ Inspect",
    },
    overview: {
      eyebrow: "One toolkit",
      title: [
        ["Everything a review needs."],
        [{ text: "Right where you ", dim: true }, { text: "work.", serif: true, dim: true }],
      ],
      lede: "Compare, capture and inspect without leaving the page. Page tools work even without a reference.",
      ledeStrong: "One extension. Every feature free.",
      facts: [
        { value: "5", label: "On-page tools", detail: "Layers, Screenshot, Color Picker, Page Ruler, Inspector" },
        { value: "5", label: "Side-panel tools", detail: "Assets, Vision, SEO, Stack, Element Selector" },
        { value: "6", label: "Devices side by side", detail: "Rotate, sync scrolling, save screenshots or video" },
        { value: "8", label: "Interface languages", detail: "Light or dark mode, five accent colors" },
        { value: "0", label: "Accounts or paid tiers", detail: "No PixelGhost analytics, ads or tracking", accent: true },
      ],
    },
    chapters: {
      eyebrow: "Inside PixelGhost",
      title: [["Six ways to look"], [{ text: "closer.", serif: true }]],
      link: { label: "How to use every tool", href: "/products/pixelghost/guide/" },
      items: [
        {
          id: "compare",
          icon: "layers",
          kicker: "Layers",
          title: "Compare with precision.",
          tagline: "Your design. On the real page.",
          description:
            "Add reference images from files, folders, your clipboard or an HTTPS link. Work with multiple layers, adjust position, scale and rotation, then use opacity and blend modes to reveal mismatches.",
          points: [
            "Files, folders, clipboard or an HTTPS link",
            "Multiple layers, autosaved for each page",
            "Position, scale and rotation",
            "Opacity and blend modes",
          ],
          footnote: { before: "Hold", keys: ["\\"], after: "to hide the reference · Arrows nudge 1px" },
          visual: {
            kind: "image",
            src: "/products/pixelghost/store-comparison.png",
            alt: "PixelGhost overlay at 55% opacity revealing a call-to-action button 8 pixels out of place.",
            width: 1280,
            height: 800,
          },
        },
        {
          id: "capture",
          icon: "camera",
          kicker: "Screenshot · Editor · Steps",
          title: "Capture the details.",
          tagline: "Mark it up. Walk it through.",
          description:
            "Capture a full page, visible area, element or selected region. Window capture uses the browser’s sharing dialog to capture a window or screen you select, which may include browser controls or other apps. Area over window crops that shared image to the selected area. Sharing ends after the capture. Add arrows, notes, highlights and blur, or crop in the editor. Combine captures into a Steps walkthrough and save or copy the finished picture.",
          points: [
            "Full page, visible area, an area, one element or a shared window/screen",
            "Numbered notes, arrows, boxes, text, highlights, blur, crop",
            "Steps across pages and tabs, finished as one picture",
            "Recent keeps your last twelve, on your device",
          ],
          footnote: { before: "PixelGhost hides its own widget before every capture" },
          visual: { kind: "capture" },
        },
        {
          id: "on-page",
          icon: "ruler",
          kicker: "Color · Ruler · Inspector",
          title: "Work right on the page.",
          tagline: "No detour through DevTools.",
          terms: [
            { term: "Color Picker", text: "Sample colors, explore page palettes and check contrast." },
            { term: "Page Ruler", text: "Measure elements, spacing and alignment." },
            { term: "Inspector", text: "Read computed styles, inspect the box model and try temporary CSS or font changes." },
          ],
          termsLayout: "stack",
          footnote: { keys: ["Alt", "Shift", "C"], after: "starts the screen eyedropper" },
          visual: {
            kind: "image",
            src: "/products/pixelghost/store-widget-tools.png",
            alt: "The PixelGhost floating widget beside its five on-page tools: Layers, Screenshot, Color Picker, Page Ruler and Inspector.",
            width: 1280,
            height: 800,
          },
        },
        {
          id: "devices",
          icon: "devices",
          kicker: "Device Simulator",
          title: "Preview more screens.",
          tagline: "More screens. One workspace.",
          description:
            "Compare up to six device frames side by side. Rotate, sync scrolling and save screenshots or video. Pick phones, foldables, tablets or laptops — or build your own device.",
          footnote: { before: "Runs in your desktop browser · Not a replacement for real-device testing" },
          visual: {
            kind: "image",
            src: "/products/pixelghost/store-devices.png",
            alt: "The Device Simulator previewing the same page on an iPhone 16 and a Pixel 9 side by side.",
            width: 1280,
            height: 800,
          },
          wide: true,
        },
        {
          id: "beneath",
          icon: "search",
          kicker: "DevTools side panel",
          title: "Look beneath the design.",
          tagline: "Understand the whole page.",
          terms: [
            { term: "Assets", text: "Find and save images, icons, fonts and media." },
            { term: "Vision", text: "Preview color-vision and sight-loss effects." },
            { term: "SEO", text: "Review metadata, headings, links, structured data and search/share previews. Run the separate AI answers Deep scan for answer-engine readiness." },
            { term: "Stack", text: "Detect frameworks, CMS platforms and libraries from page signals." },
            { term: "Element Selector", text: "Find, highlight and export CSS selector matches." },
          ],
          termsLayout: "grid",
          visual: {
            kind: "image",
            src: "/products/pixelghost/store-side-panel.png",
            alt: "The DevTools side panel's SEO audit listing things to fix across meta tags, headings, images and structured data.",
            width: 1280,
            height: 800,
          },
        },
        {
          id: "projects",
          icon: "folder",
          kicker: "Projects & history",
          title: "Pick up where you left off.",
          tagline: "Ready for your next review.",
          description:
            "Save named projects and restore references and settings for each saved page URL. Keep working from the floating widget with the popup closed. Page tools also work without a reference.",
          points: [
            "Named projects you can reuse on another page",
            "Layers remembered for each page URL",
            "Protect a layer, or a whole page, from deletion",
          ],
          visual: {
            kind: "image",
            src: "/products/pixelghost/store-projects.png",
            alt: "Saved PixelGhost projects and the page layer history.",
            width: 1280,
            height: 800,
          },
        },
      ],
    },
    paper: {
      eyebrow: "Free and local",
      title: [
        ["Every feature is ", { text: "free.", serif: true }],
        [{ text: "Your work stays yours.", dim: true }],
      ],
      lede: "No account, paid tier or trial.",
      ledeStrong: "Choose light or dark mode, five accent colors and an interface in eight languages.",
      card: {
        icon: "shield",
        title: "Local-first by design.",
        body: "Workspaces, preferences, captures and score histories stay in your browser profile. No PixelGhost analytics, ads, tracking or uploads to an operator or AI analysis server.",
        fine: "Selected images, fonts, previews and site checks still make web requests. Device frames load the site with its usual browser session. Page scripts may inspect references and capture previews displayed on that page.",
        link: { label: "Read the privacy policy", href: "/products/pixelghost/privacy/" },
      },
      terms: [
        { term: "IndexedDB", text: "URL-keyed workspaces, images and named projects, the last twelve screenshots, a Steps walkthrough in progress, and up to twenty SEO deep-scan results per page." },
        { term: "Local storage", text: "Consent, display and tool preferences, recent colors, selector rules and custom devices." },
        { term: "Recordings", text: "Saved to your device and not retained in the extension." },
        { term: "Clipboard", text: "Read access is optional and requested only when you select Paste. Ordinary Ctrl+V paste works without it." },
      ],
    },
    closer: {
      kind: "keyboard",
      eyebrow: "Keyboard shortcuts",
      title: [["Hands on ", { text: "the keys.", serif: true }]],
      lede: "Use Ctrl on Windows and Linux, Command on macOS. Change the widget binding in your browser’s extension shortcut settings.",
      shortcuts: [
        { keys: ["Alt", "Shift", "G"], action: "Show or hide the widget and overlays", when: "Browser command" },
        { hold: true, keys: ["\\"], action: "Hide the reference temporarily", when: "Widget and overlay visible" },
        { keys: ["← ↑ → ↓"], action: "Nudge by 1 pixel; add Shift for 10", when: "Widget and overlay visible" },
        { keys: ["Ctrl/Cmd", "V"], action: "Add a copied image", when: "Popup, or page with the widget visible, outside editable fields" },
        { keys: ["Alt", "Shift", "C"], action: "Start the screen eyedropper", when: "Color Picker open" },
        { keys: ["Alt", "Shift", "1 2 3"], action: "Select an area, capture the visible page, capture the full page", when: "Screenshot open" },
      ],
      link: { label: "The complete shortcut table", href: "/products/pixelghost/guide/#keyboard-shortcuts" },
      notesTitle: "Good to know",
      notes: [
        { lead: "Protected browser pages are unsupported;", text: "framing restrictions can limit device previews." },
        { lead: "Vision effects are approximations,", text: "not medical assessments or accessibility certification." },
        { lead: "AI answers uses a local, deterministic rubric", text: "with same-site probes; scores do not predict rankings or citations." },
        { lead: "Stack detection can be incomplete", text: "and is not a vulnerability scan." },
      ],
    },
    docs: {
      lede: "How each tool works, what PixelGhost stores, and where to get help.",
      ledeStrong: "Licensed under Apache 2.0.",
      items: [
        { label: "Guide", title: "How to use the tools", text: "Every tool, step by step, with the complete shortcut table.", href: "/products/pixelghost/guide/" },
        { label: "Support", title: "Support & issues", text: "Search known issues or report a bug on GitHub.", href: "/products/pixelghost/support/" },
        { label: "Policy", title: "Privacy policy", text: "What PixelGhost handles, where it stays and how to delete it.", href: "/products/pixelghost/privacy/" },
        { label: "Open source", title: "Third-party notices", text: "The open-source packages that ship inside the extension.", href: "/products/pixelghost/notices/" },
      ],
    },
    cta: {
      eyebrow: "Get PixelGhost",
      title: [["Ready for your"], ["next ", { text: "review?", serif: true, accent: true }]],
      text: "Install PixelGhost, open the page you are reviewing and press Alt+Shift+G.",
      secondary: { label: "Public docs", href: "https://github.com/AbhishekSRajput/pixelghost" },
    },
    support: {
      repo: {
        owner: "AbhishekSRajput",
        name: "pixelghost",
        issuesUrl: "https://github.com/AbhishekSRajput/pixelghost/issues",
        newIssueUrl: "https://github.com/AbhishekSRajput/pixelghost/issues/new",
      },
      intro: {
        strong: "PixelGhost support happens in the open, on GitHub Issues.",
        body: "Bug reports, questions and suggestions live in the public PixelGhost repository — so a fix or workaround found once can help everyone who runs into the same thing.",
      },
      steps: [
        { title: "Rule out the page", text: "PixelGhost works on ordinary http:// and https:// pages. Reload a supported page and try the action again." },
        { title: "Search existing issues", text: "Someone may have reported it already. If so, add what you are seeing to that issue instead of starting a new one.", link: "issues" },
        { title: "Open a new issue", text: "Describe the problem with the details listed below. Keep private images, URLs and data out — issues are public.", link: "new" },
        { title: "Follow the thread", text: "Questions and fixes are answered on the issue itself. Subscribe on GitHub to be notified when it changes." },
      ],
      checks: {
        title: [["Three quick ", { text: "checks.", serif: true }]],
        lede: "Most surprises come from the page, the shortcut or the site’s framing rules.",
        ledeStrong: "These take a minute.",
        items: [
          { icon: "browser", title: "Supported pages", text: "Browser-internal pages, extension stores and other restricted pages do not allow extensions to inject overlays. If the affected page is supported, reload it and try the action again before reporting." },
          { icon: "keyboard", title: "Keyboard shortcuts", text: "Check the widget toggle in your browser’s extension shortcut settings: Alt+Shift+G is the suggested default and may be unassigned if it conflicts with another shortcut. Color and capture shortcuts need their tools open.", link: { label: "Shortcut guide", href: "/products/pixelghost/guide/#keyboard-shortcuts" } },
          { icon: "devices", title: "Device previews", text: "Previews load the site in frames and can be limited by its framing rules. Say whether Allow framing, High fidelity or Stay on after reload was on. Previews use your desktop browser’s engine." },
        ],
      },
      include: [
        "The PixelGhost version and your browser name and version.",
        "Clear steps to reproduce the problem.",
        "What you expected and what happened instead.",
        "The affected tool: Layers, Color, Ruler, Inspector, Screenshot, its editor or Steps, Devices, Element Selector, Assets, Vision, SEO, or Stack.",
        "Whether the popup or side panel was open, and whether reloading the page changes the result. For keyboard issues, your operating system.",
        "Screenshots or error messages, if they are safe to share.",
      ],
      template: [
        "**PixelGhost version:**",
        "**Browser and version:**",
        "**Tool:** Layers / Screenshot / Devices / …",
        "**Popup or side panel open:** yes / no",
        "",
        "### Steps to reproduce",
        "1.",
        "2.",
        "",
        "### Expected",
        "",
        "### What happened",
      ],
      privacy: {
        keepOut: "Private overlay images, captures or recordings, audit exports, sensitive page URLs, personal information, or other confidential data.",
        emailFor: "Privacy requests, security reports, or support that requires private details.",
      },
      faq: [
        { question: "Why doesn’t PixelGhost run on every page?", answer: "PixelGhost works on ordinary HTTP and HTTPS pages. Browser-internal pages, extension stores and other restricted pages do not allow overlays. On a supported page, reload and try the action again." },
        { question: "Alt+Shift+G doesn’t do anything.", answer: "The shortcut can be unassigned if another extension uses it, so check your browser’s extension shortcut settings. It also does nothing before first-use consent or on a browser-restricted page." },
        { question: "Do I need an overlay to use the inspection tools?", answer: "No. Open a supported page and launch a tool from the popup’s TOOLS section or the icon rail in the on-page widget. The inspection tools work without an overlay layer." },
        { question: "Why did my overlay disappear when I opened a tool?", answer: "Color Picker and Element Selector temporarily stand overlay layers aside so they read the page itself. Inspector does the same by default; Show design keeps the reference visible. Page Ruler keeps the overlay visible, and Screenshot lets you choose whether to include it." },
        { question: "A site won’t load in the Device Simulator.", answer: "Sites that refuse framing with X-Frame-Options can still be previewed. A site whose Content-Security-Policy refuses offers Allow framing. That exception applies only to the page’s exact origin in this tab, until the simulator closes." },
        { question: "Do I have to allow clipboard access?", answer: "No. The Paste button asks for optional clipboard-read permission when you select it. You can decline and use local files, a folder, an HTTPS image URL, or ordinary Ctrl+V paste instead." },
        { question: "Where do my screenshots go?", answer: "Only where you send them: a file you save or the clipboard you copy to. Recent keeps your last twelve on your device so you can copy or save them again; Clear all deletes them. Captures are never uploaded." },
      ],
    },
    notices: {
      intro: "PixelGhost includes software developed by third parties. This covers the production packages and build-generated runtime and CSS in the distributed extension, built from the committed lockfile.",
      introStrong: "Build-time and test-only tools that emit no distributed code are not listed.",
      groups: [
        {
          title: "Build-generated runtime and CSS",
          packages: [
            { name: "Vite", version: "5.4.21", license: "MIT", role: "Module-preload runtime", source: "https://github.com/vitejs/vite/tree/v5.4.21/packages/vite", sourceLabel: "vitejs/vite" },
            { name: "@crxjs/vite-plugin", version: "2.7.1", license: "MIT", role: "Extension/content loader runtime", source: "https://github.com/crxjs/chrome-extension-tools/tree/v2.7.1/packages/vite-plugin", sourceLabel: "crxjs/chrome-extension-tools" },
            { name: "Tailwind CSS", version: "3.4.19", license: "MIT", role: "Preflight and generated utility CSS", source: "https://github.com/tailwindlabs/tailwindcss/tree/v3.4.19", sourceLabel: "tailwindlabs/tailwindcss" },
            { name: "tailwindcss-animate", version: "1.0.7", license: "MIT", role: "Generated animation CSS", source: "https://github.com/jamiebuilds/tailwindcss-animate/tree/v1.0.7", sourceLabel: "jamiebuilds/tailwindcss-animate" },
          ],
        },
        {
          title: "React and Preact runtimes",
          packages: [
            { name: "React", version: "18.3.1", license: "MIT", source: "https://github.com/facebook/react/tree/v18.3.1/packages/react", sourceLabel: "facebook/react" },
            { name: "React DOM", version: "18.3.1", license: "MIT", source: "https://github.com/facebook/react/tree/v18.3.1/packages/react-dom", sourceLabel: "facebook/react" },
            { name: "Scheduler", version: "0.23.2", license: "MIT", source: "https://github.com/facebook/react/tree/v18.3.1/packages/scheduler", sourceLabel: "facebook/react" },
            { name: "Preact", version: "10.29.8", license: "MIT", source: "https://github.com/preactjs/preact/tree/10.29.8", sourceLabel: "preactjs/preact" },
          ],
        },
        {
          title: "Libraries",
          packages: [
            { name: "Zustand", version: "5.0.14", license: "MIT", source: "https://github.com/pmndrs/zustand/tree/v5.0.14", sourceLabel: "pmndrs/zustand" },
            { name: "idb", version: "8.0.3", license: "ISC", source: "https://github.com/jakearchibald/idb/tree/v8.0.3", sourceLabel: "jakearchibald/idb" },
            { name: "lucide-react", version: "0.462.0", license: "ISC", source: "https://github.com/lucide-icons/lucide/tree/0.462.0/packages/lucide-react", sourceLabel: "lucide-icons/lucide" },
            { name: "thinking-orbs", version: "0.3.2", license: "MIT", role: "One ported animation: the “working” orb at its 20px preset", source: "https://github.com/Jakubantalik/Libraries.dev", sourceLabel: "Jakubantalik/Libraries.dev" },
          ],
        },
      ],
      licenses: [
        {
          name: "MIT License",
          appliesTo: "Vite, @crxjs/vite-plugin, Tailwind CSS, tailwindcss-animate, React, React DOM, Scheduler, Preact, Zustand, thinking-orbs",
          copyrights: [
            "Copyright (c) 2019-present, VoidZero Inc. and Vite contributors",
            "Copyright (c) 2019 jacksteamdev",
            "Copyright (c) Tailwind Labs, Inc.",
            "Copyright (c) 2020 Jamie Kyle",
            "Copyright (c) Facebook, Inc. and its affiliates.",
            "Copyright (c) 2015-present Jason Miller",
            "Copyright (c) 2019 Paul Henschel",
            "Copyright (c) 2026 Jakub Antalik",
          ],
          paragraphs: MIT_TEXT,
        },
        {
          name: "ISC License",
          appliesTo: "idb, lucide-react",
          copyrights: ["Copyright (c) 2016, Jake Archibald <jaffathecake@gmail.com>", LUCIDE_COPYRIGHT],
          paragraphs: ISC_TEXT,
        },
      ],
      own: "The PixelGhost source code is provided under the Apache License 2.0. The third-party licenses above apply to their respective components and are not replaced by PixelGhost’s project license.",
    },
  },
  youscroll: {
    logo: "/products/youscroll/brand-mark.png",
    label: youScrollMarketing.release.socialAvailable ? "Chrome extension · Watch together" : "Chrome extension · Preview",
    hasGuide: false,
    hasPricing: true,
    nextLine: "Your people. Your watch party.",
    hero: {
      meta: { accent: youScrollMarketing.release.badge, text: youScrollMarketing.release.socialAvailable ? "Sign in for Social · Local Play" : "Local Play available · Social preview" },
      eyebrow: "Watch parties, voice and a little mischief",
      title: [["Your people."], ["Your ", { text: "watch party.", serif: true, accent: true, swoosh: true }]],
      lead: "On YouTube, reading the comments pushes the video off the top of the screen.",
      body: "YouScroll gives Comments and Up Next their own full-height panel beside the player, and adds a Video playground for doodles, GIFs, throws and face effects over the video — all on your device.",
      secondary: { label: "See how it works", href: "#how-it-works" },
      image: {
        src: "/products/youscroll/store-panel.png",
        alt: "YouScroll store illustration: Comments and Up Next in a full-height panel beside the video, with the Play button above it.",
        position: "96% 30%",
        caption: "Read the comments. Keep the video in view.",
        credit: "Supplied preview",
      },
      note: { before: youScrollMarketing.release.notice },
      motto: "Watch ↔ Read ↔ Play",
    },
    overview: {
      eyebrow: "Deliberately narrow",
      title: [["One page."], [{ text: "A better ", dim: true }, { text: "flow.", serif: true, dim: true }]],
      lede: "Use local YouTube tools today, and explore what watching together can look like.",
      ledeStrong: "The Social preview is a demonstration; configured live builds use accounts and a backend.",
      facts: [
        { value: "1", label: "Site for the local preview", detail: "YouTube comments and local Play tools" },
        { value: "4", label: "Playground tools", detail: "Doodle, GIFs, Throw and Faces, over the video" },
        { value: "90", label: "Built-in reaction GIFs", detail: "Under All, your most used first, and in nine mood tabs" },
        { value: "0", label: "Social connections in preview", detail: "Live Social has separate account, party and voice data flows", accent: true },
      ],
    },
    chapters: {
      eyebrow: "Inside YouScroll",
      title: [["The video stays."], ["The page ", { text: "moves around it.", serif: true }]],
      link: { label: "See pricing for watch parties", href: "/products/youscroll/pricing/" },
      items: [
        {
          id: "comments",
          icon: "panel",
          kicker: "Comments · Up Next",
          title: "Comments get their own column.",
          tagline: "Read without losing the video.",
          description:
            "Comments and Up Next share a full-height panel beside the player and scroll in separate panes without moving it. Choose which pane opens first, and YouTube’s own comment loading keeps working as you reach the bottom.",
          points: ["Separate panes, no page scroll", "Pick the pane that opens first", "YouTube’s own loading, untouched"],
          visual: {
            kind: "image",
            src: "/products/youscroll/store-panel.png",
            alt: "A watch page with Comments and Up Next in a full-height panel beside the video.",
            width: 1280,
            height: 800,
          },
        },
        {
          id: "doodle",
          icon: "layers",
          kicker: "Video playground · Doodle",
          title: "Draw right on the moment.",
          tagline: "Mark it, then clear it.",
          description:
            "Open the Video playground directly in Doodle, with a pen, eraser, six colors and an adjustable size. Undo with Ctrl+Z or clear everything at once; the video keeps playing underneath.",
          points: ["Pen, eraser and six colors", "Undo (Ctrl+Z) and Clear all"],
          visual: {
            kind: "image",
            src: "/products/youscroll/store-doodle.png",
            alt: "The Video playground's Doodle tab, with a circle, a star and an arrow drawn over the video.",
            width: 1280,
            height: 800,
          },
        },
        {
          id: "gifs",
          icon: "image",
          kicker: "Video playground · GIFs",
          title: "90 GIFs. Original quality.",
          tagline: "Your favorites first.",
          description:
            "Pick from 90 included reaction GIFs under All, with your most used first, or in Happy, Laugh, Love, Hype, Sad, Angry, Scared, Confused and Reactions tabs, then drag and resize them over the video. Up to four play together at their original resolution and timing. The pick count behind All stays in this browser; there is no GIF import or upload.",
          points: ["90 included reaction GIFs", "Your most used first, under All", "Counted in this browser, never uploaded"],
          // The supplied store-gifs.png shows the removed import and Saved GIFs shelf, so this chapter stays text-only.
        },
        {
          id: "throw",
          icon: "stack",
          kicker: "Video playground · Throw",
          title: "A little mischief.",
          tagline: "Eight ways to throw it.",
          description:
            "Throw tomatoes, eggs, slime, confetti, flowers, hearts, stars or snowballs, with flight arcs, squash and particle bursts that respect reduced-motion preferences.",
          points: ["Eight throwables", "Respects reduced motion"],
          visual: {
            kind: "image",
            src: "/products/youscroll/store-throw.png",
            alt: "The Throw tab, with a tomato, slime, confetti, a heart and a star splatted over the video.",
            width: 1280,
            height: 800,
          },
        },
        {
          id: "faces",
          icon: "eye",
          kicker: "Video playground · Faces",
          title: "Try a disguise.",
          tagline: "Or bring your own.",
          description:
            "Add a moustache, horns, hair, a hero mask, a pirate patch, red charging Laser Eyes or a Super Saiyan power-up, or import a PNG, JPEG or WebP as your own sticker. Local face landmarks follow position and rotation. Tracking starts only when you pick a sticker; it does not identify people, upload frames or save face geometry.",
          points: ["Seven built-in effects", "Your own PNG, JPEG or WebP", "Processed on the device only"],
          visual: {
            kind: "image",
            src: "/products/youscroll/store-faces.png",
            alt: "The Faces tab with its sticker choices, including Laser eyes, Super Saiyan and a custom asset.",
            width: 1280,
            height: 800,
          },
        },
        {
          id: "picture-in-picture",
          icon: "pip",
          kicker: "Picture-in-Picture",
          title: "Pop the video out.",
          tagline: "Float it above everything.",
          description:
            "Open the current video in the browser’s own Picture-in-Picture window from a button in the player controls, so it floats above your other applications.",
          points: ["Toggle each feature from the toolbar popup", "Changes apply in open tabs, without a reload"],
        },
        {
          id: "watch-together",
          icon: "devices",
          kicker: youScrollMarketing.release.socialAvailable ? "Live Social · Watch together" : "Social preview · Watch together",
          title: "Watch it together.",
          tagline: "Joining is always free.",
          description:
            `Hosting or joining a party requires sign-in. Free rooms hold ${youScrollMarketing.capacity.free} people, including the owner, on every supported service; Pro rooms hold ${youScrollMarketing.capacity.pro} and add voice. Solo Play is free on every supported service too. Every account's ${youScrollMarketing.trialDays}-day Pro trial starts automatically at first sign-in, with no card. ${youScrollMarketing.release.notice}`,
          points: ["Synced play, pause and seek", "Free hosting on every supported service", "A Pro trial at sign-in for larger rooms and voice"],
        },
      ],
    },
    paper: {
      eyebrow: "Where it runs",
      title: [["One site."], [{ text: "Your device, ", dim: true }, { text: "your files.", serif: true, dim: true }]],
      lede: "Local Play and the Social preview work without a YouScroll account. Configured live builds add opt-in sign-in and a backend.",
      ledeStrong: "See the privacy policy for each build’s permissions and data flows.",
      card: {
        icon: "shield",
        title: "Local-first, deliberately narrow.",
        body: "Settings use Chrome sync. A count of the packaged GIFs you pick stays in this browser’s local extension storage and never syncs or uploads. Doodles, throws, GIF placements, imported face images, sampled frames and face geometry stay in tab memory.",
        fine: "Local Play does not upload face images you add or face data. Live parties relay current playback, chat and shared effects; voice uses Cloudflare Realtime. Page scripts can inspect visible extension controls and chat.",
        link: { label: "Read the privacy policy", href: "/products/youscroll/privacy/" },
      },
      terms: [
        { term: "Local preview", text: "Runs on YouTube with local Play tools and clearly labelled Social demo state. It makes no Social network requests." },
        { term: "GIF picks", text: "A count per packaged GIF lists your most used first. It stays in this browser profile and is never sent anywhere." },
        { term: "Face tracking", text: "Starts only when you pick a face sticker. A bundled model samples video pixels on the device; nothing is downloaded at runtime or uploaded." },
        { term: "Live Social", text: "A configured live build uses a service worker for accounts and parties and an offscreen page for optional voice. No camera, history, cookies or all-sites permission is requested." },
      ],
    },
    closer: {
      kind: "cards",
      eyebrow: "Good manners",
      title: [["It steps aside, ", { text: "on purpose.", serif: true }]],
      lede: "Every borrowed page element returns to its original place.",
      ledeStrong: "Switch a feature off or navigate away and YouTube’s layout comes back exactly as it was.",
      cards: [
        { title: "Theater mode and fullscreen", text: "YouTube reflows into one wide column, so the panel steps aside. Press T or leave fullscreen and it comes back. The Play entry stays in the player controls where supported." },
        { title: "Narrow windows", text: "Below 1025 pixels wide, YouTube moves the right column underneath the video, so the comments panel steps aside. Widen the window and it comes back." },
        { title: "Live chat and no comments", text: "Live streams, premieres and chat replays show a chat panel instead of comments, and some videos have comments disabled. Mixes and playlists still get the panel." },
      ],
    },
    docs: {
      lede: "What YouScroll stores, what it costs, and where to get help.",
      ledeStrong: "Licensed under Apache 2.0.",
      items: [
        { label: "Support", title: "Support & issues", text: "Search known issues or report one on GitHub.", href: "/products/youscroll/support/" },
        { label: "Policy", title: "Privacy policy", text: "Settings, GIF pick counts, local face tracking and, for watch parties, accounts.", href: "/products/youscroll/privacy/" },
        { label: "Plans", title: "Pricing", text: "Free rooms on every supported service, larger Pro rooms and voice, and a 14-day trial at sign-in — with availability clearly marked.", href: "/products/youscroll/pricing/" },
        { label: "Terms", title: "Terms of service", text: "The rules for using YouScroll and its paid plan, including third-party compatibility.", href: "/products/youscroll/terms/" },
        { label: "Refunds", title: "Refund policy", text: "Trial activation, cancellation, refunds, service interruptions and billing mistakes.", href: "/products/youscroll/refunds/" },
        { label: "Open source", title: "Third-party notices", text: "The open-source packages, model and assets inside the extension.", href: "/products/youscroll/notices/" },
        { label: "Compare", title: "YouScroll vs Teleparty", text: "Services, prices, room sizes and voice side by side, from each product's own pages.", href: "/products/youscroll/teleparty-alternative/" },
      ],
    },
    cta: {
      eyebrow: "Get YouScroll",
      title: [["Make the moment"], [{ text: "yours.", serif: true, accent: true }]],
      text: "Add it to Chrome and open any YouTube video.",
      secondary: { label: "See pricing", href: "/products/youscroll/pricing/" },
    },
    support: {
      repo: {
        owner: "AbhishekSRajput",
        name: "public-youscroll",
        issuesUrl: "https://github.com/AbhishekSRajput/public-youscroll/issues",
        newIssueUrl: "https://github.com/AbhishekSRajput/public-youscroll/issues/new",
      },
      intro: {
        strong: "YouScroll support happens in the open, on GitHub Issues.",
        body: "Bug reports, questions and suggestions live in the public YouScroll repository — so a fix or workaround found once can help everyone who runs into the same thing.",
      },
      steps: [
        { title: "Check it isn’t stepping aside", text: "The comments panel steps aside in theater mode, fullscreen, narrow windows, live chat and on videos without comments. If none apply, reload the page and try again." },
        { title: "Search existing issues", text: "Someone may have reported it already. If so, add what you are seeing to that issue instead of starting a new one.", link: "issues" },
        { title: "Open a new issue", text: "Describe the problem with the details listed below. Keep personal information and private video links out — issues are public.", link: "new" },
        { title: "Follow the thread", text: "Questions and fixes are answered on the issue itself. Subscribe on GitHub to be notified when it changes." },
      ],
      checks: {
        title: [["Is it stepping ", { text: "aside?", serif: true }]],
        lede: "The local preview’s comments panel rearranges YouTube watch pages. Live Social builds have separate controls on the supported streaming sites.",
        ledeStrong: "Each of these looks like it stopped working.",
        items: [
          { icon: "panel", title: "My comments panel is missing", text: "Open a regular YouTube watch page, leave theater or fullscreen, and widen the window to at least 1025 pixels. Live chat and videos with comments disabled don’t have the comments panel. Mixes and playlists should still work. If none apply, reload the page." },
          { icon: "browser", title: "I can’t find Social or Play", text: "Open the extension popup and check the site and widget toggles. While YouScroll’s side panel is open, Social and Play are in it and the floating bar is hidden; close the panel to bring the bar back. You can switch the panel off under Features › Side panel. In a live build the floating bar fades after 2.5 seconds over a playing title or in fullscreen; move the pointer to bring it back. Solo Play is free on every supported service. Free accounts can also host four people or join a friend’s party on any supported service." },
          { icon: "pip", title: "The party isn’t following the video", text: "Check that you’re watching on the party’s service and have access to the title. Choose Open to follow a party on another service. Prime Video and JioHotstar need a verified title for playback sync; when a title can’t be identified, chat and enabled voice can still work." },
          { icon: "terminal", title: "Something keeps going wrong", text: "Note the affected feature, service and visible error, then reload and try again. If the YouTube panel is missing on a regular watch page, open F12 → Console and look for a [YouScroll] line. Share only that relevant line, with private details removed." },
        ],
      },
      include: [
        "The YouScroll version, browser name and browser version.",
        "Clear steps to reproduce the problem.",
        "What you expected and what happened instead.",
        "The streaming service and affected feature: Comments, Play, Social, voice or popup. Include whether the build says Preview or Live.",
        "Any [YouScroll] line from the browser console.",
        "Your window size, if the problem looks like a layout one.",
      ],
      template: [
        "**YouScroll version:**",
        "**Browser and version:**",
        "**Build:** Preview / Live",
        "**Service and feature:**",
        "**Window size:**",
        "**Console line:** [YouScroll] …",
        "",
        "### Steps to reproduce",
        "1.",
        "2.",
        "",
        "### Expected",
        "",
        "### What happened",
      ],
      privacy: {
        keepOut: "Personal information, private video links, screenshots containing your account details, or other confidential data. Link a specific video only when it is genuinely needed to reproduce the problem.",
        emailFor: "Privacy requests, security reports, billing questions, or support that requires private details.",
        note: "Share only the relevant operational error, after checking it for private details. Remove credentials, party codes, invitation links, names and private chat from logs and screenshots before attaching them.",
      },
      faq: [
        { question: "Why did the comments panel disappear?", answer: "The panel deliberately steps aside in theater mode, fullscreen, or windows narrower than 1025 pixels. Return to normal view and widen your window. Live streams, premieres, chat replays and videos with comments disabled do not provide a comments panel." },
        { question: "Why can’t I start a real party in Preview?", answer: "Preview is a local demonstration: its sample friends, chat and party reset when it remounts. It doesn’t connect people. Real parties need the current YouScroll from the store and each participant’s own sign-in. The notice at the top of this page shows what the current release includes." },
        { question: "Do I need Pro to host on Netflix or another streaming service?", answer: `No. Free accounts can host up to ${youScrollMarketing.capacity.free} people, including the host, on YouTube, Netflix, Prime Video, JioHotstar and Crunchyroll. Everyone signs in and needs their own access to the title. Pro adds rooms of ${youScrollMarketing.capacity.pro} and voice, and every account gets ${youScrollMarketing.trialDays} days of Pro at its first sign-in.` },
        { question: "Why did Play disappear inside a party?", answer: "The owner chooses which shared effects the room allows. If Drawing, GIFs and Throw are all switched off, Play disappears for that room. Enabled emoji reactions remain beside chat. Face effects are not shared party tools." },
        { question: "How does voice work in a live party?", answer: "A Pro or trial host can enable voice for the room. Each person chooses to join the call and grants microphone permission when prompted; joining the watch party alone doesn’t open the microphone. If voice fails, include the visible error and browser version in your report, without private room or account details." },
        { question: "Do I need to reload after changing a setting?", answer: "No. Toggles in the toolbar popup apply to already-open tabs immediately. Turning off the YouTube layout feature restores YouTube’s layout. Social and Play toggles update their widgets on the affected supported sites." },
        { question: "Are my GIFs or the video uploaded anywhere?", answer: "No. Play’s GIFs come packaged with YouScroll; only a count of your picks is kept, in this browser, and it is never sent anywhere. Face images you add and face data stay on your device, and local Play artwork stays in tab memory. In a live party, packaged GIF IDs, drawing segments and throws are relayed to the other members. Voice is sent through Cloudflare Realtime only when you join a call." },
        { question: "Does removing YouScroll delete my account or cancel a plan?", answer: "No. If you signed in, Delete account is available in the extension popup. Manage billing opens the payment provider’s portal for an existing subscription. Uninstalling doesn’t perform either action. Email support if you need private account or billing help." },
      ],
    },
    notices: {
      intro: "YouScroll includes software developed by third parties. This covers the production packages and build-generated runtime and CSS in the distributed extension, built from the committed lockfile.",
      introStrong: "Build-time and test-only tools that emit no distributed code — TypeScript, ESLint, Prettier, Vitest, PostCSS and their dependencies — are not listed.",
      note: "The settings popup bundles its React UI dependencies. The content script uses a packaged GIF worker for local optimization and an adapted pico face-detector fallback with a lazily loaded packaged cascade. An extension-owned worker bundles MediaPipe with its local model and WebAssembly runtime. Nothing is downloaded at runtime. The 90 built-in GIFs were supplied by the project owner for Play; only 24 of them, the animal and meme GIFs, are also offered as Pro animated profile pictures, and GIFs showing characters or real people are not. The four free profile pictures were drawn for YouScroll after the Play Pals characters.",
      groups: [
        {
          title: "Bundled runtime packages",
          note: "@radix-ui/react-switch brings with it the Radix primitives it is built from — @radix-ui/primitive, react-compose-refs, react-context, react-primitive, react-use-controllable-state, react-use-effect-event, react-use-layout-effect and react-use-size — all published by the same project under the MIT License. gifenc runs only after a user chooses a GIF and re-encodes it locally; no media is sent away.",
          packages: [
            { name: "React", version: "18.3.1", license: "MIT", role: "Settings popup UI", source: "https://github.com/facebook/react/tree/v18.3.1/packages/react", sourceLabel: "facebook/react" },
            { name: "React DOM", version: "18.3.1", license: "MIT", role: "Settings popup rendering", source: "https://github.com/facebook/react/tree/v18.3.1/packages/react-dom", sourceLabel: "facebook/react" },
            { name: "@radix-ui/react-slot", version: "1.5.0", license: "MIT", role: "Popup component composition", source: "https://github.com/radix-ui/primitives", sourceLabel: "radix-ui/primitives" },
            { name: "@radix-ui/react-switch", version: "1.4.1", license: "MIT", role: "Accessible toggle in the popup", source: "https://github.com/radix-ui/primitives", sourceLabel: "radix-ui/primitives" },
            { name: "clsx", version: "2.1.1", license: "MIT", role: "Conditional class names", source: "https://github.com/lukeed/clsx/tree/v2.1.1", sourceLabel: "lukeed/clsx" },
            { name: "tailwind-merge", version: "2.6.1", license: "MIT", role: "Tailwind class deduplication", source: "https://github.com/dcastil/tailwind-merge/tree/v2.6.1", sourceLabel: "dcastil/tailwind-merge" },
            { name: "gifenc", version: "1.0.3", license: "MIT", role: "Local lossless GIF re-encoding", source: "https://github.com/mattdesl/gifenc", sourceLabel: "mattdesl/gifenc" },
            { name: "@mediapipe/tasks-vision", version: "0.10.32", license: "Apache-2.0", role: "Local face-landmark worker and WASM", source: "https://github.com/google-ai-edge/mediapipe", sourceLabel: "google-ai-edge/mediapipe" },
          ],
        },
        {
          title: "Effects and fonts",
          note: "metal-fx’s own NOTICE records that its bundle includes the liquidMetal fragment shader and a sizing vertex shader from Paper Shaders (github.com/paper-design/shaders), copyright Paper Design, Inc., under the Apache License 2.0, unmodified. The Hairline kernel is copied as published with one line added so it can be imported as a module; the figures drawn on it are original to YouScroll. The Geist font files come unmodified from @fontsource-variable/geist and @fontsource-variable/geist-mono 5.3.0, with the full license shipped beside them as fonts/OFL.txt.",
          packages: [
            { name: "border-beam", version: "1.4.1", license: "MIT", role: "Highlight and loading beams", source: "https://www.npmjs.com/package/border-beam", sourceLabel: "npm: border-beam" },
            { name: "thinking-orbs", version: "0.3.2", license: "MIT", role: "Wait indicators", source: "https://www.npmjs.com/package/thinking-orbs", sourceLabel: "npm: thinking-orbs" },
            { name: "metal-fx", version: "2.0.11", license: "MIT", role: "Popup Upgrade button", source: "https://www.npmjs.com/package/metal-fx", sourceLabel: "npm: metal-fx" },
            { name: "voice-glow", version: "0.3.0", license: "MIT", role: "Glow while in a voice call", source: "https://www.npmjs.com/package/voice-glow", sourceLabel: "npm: voice-glow" },
            { name: "Hairline kernel (vendored)", version: "0.5.1", license: "MIT", role: "Line figures", source: "https://github.com/lucasmarkes/hairline", sourceLabel: "lucasmarkes/hairline" },
            { name: "Geist and Geist Mono", version: "5.3.0", license: "OFL-1.1", role: "Interface type (fonts)", source: "https://github.com/vercel/geist-font", sourceLabel: "vercel/geist-font" },
          ],
        },
        {
          title: "Local face detection",
          note: "The packaged face_landmarker.task has SHA-256 64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff; YouScroll disables its blendshape output. The decoded pico cascade has SHA-256 d8014993e7298c7b1865d1f8b855d6dbf4ec5c808bf879e2091ab6837abf90cd. Reference: N. Markus, M. Frljak, I. S. Pandzic, J. Ahlberg and R. Forchheimer, “Object Detection with Pixel Intensity Comparisons Organized in Decision Trees,” arXiv:1305.4537.",
          packages: [
            { name: "Face Landmarker model", version: "float16, v1", license: "Apache-2.0", role: "Packaged face_landmarker.task", source: "https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker", sourceLabel: "Google AI Edge" },
            { name: "pico.js cascade evaluator", version: "afffa50", license: "MIT", role: "Adapted local JavaScript fallback", source: "https://github.com/nenadmarkus/picojs/tree/afffa50ec4134a47005f2cbf8112eaa69f65f37e", sourceLabel: "nenadmarkus/picojs" },
            { name: "pico facefinder cascade", version: "7d550c7", license: "MIT", role: "Fallback detector cascade", source: "https://github.com/nenadmarkus/pico/tree/7d550c78b2c31a4e1dfc5bcdfe9da013297b5cc8", sourceLabel: "nenadmarkus/pico" },
          ],
        },
        {
          title: "Build-generated runtime and CSS",
          packages: [
            { name: "Vite", version: "8.3.5", license: "MIT", role: "Module-preload runtime", source: "https://github.com/vitejs/vite/tree/v8.3.5/packages/vite", sourceLabel: "vitejs/vite" },
            { name: "@crxjs/vite-plugin", version: "2.7.1", license: "MIT", role: "Content-script loader runtime", source: "https://github.com/crxjs/chrome-extension-tools/tree/v2.7.1/packages/vite-plugin", sourceLabel: "crxjs/chrome-extension-tools" },
            { name: "Tailwind CSS", version: "3.4.19", license: "MIT", role: "Preflight and generated utility CSS", source: "https://github.com/tailwindlabs/tailwindcss/tree/v3.4.19", sourceLabel: "tailwindlabs/tailwindcss" },
            { name: "tailwindcss-animate", version: "1.0.7", license: "MIT", role: "Generated animation CSS", source: "https://github.com/jamiebuilds/tailwindcss-animate/tree/v1.0.7", sourceLabel: "jamiebuilds/tailwindcss-animate" },
          ],
        },
      ],
      licenses: [
        {
          name: "MIT License",
          appliesTo: "React, React DOM, the Radix UI primitives, clsx, tailwind-merge, gifenc, the pico adaptation and cascade, border-beam, thinking-orbs, metal-fx, voice-glow, the Hairline kernel, Vite, @crxjs/vite-plugin, Tailwind CSS, tailwindcss-animate",
          copyrights: [
            "Copyright (c) Facebook, Inc. and its affiliates.",
            "Copyright (c) 2022 WorkOS",
            "Copyright (c) Luke Edwards <luke.edwards05@gmail.com> (lukeed.com)",
            "Copyright (c) 2021 Dany Castillo",
            "Copyright (c) 2017 Matt DesLauriers",
            "Copyright (c) 2013 Nenad Markus (pico and facefinder)",
            "Copyright (c) Nenad Markus (pico.js)",
            "Copyright (c) 2026 Jakub Antalik (border-beam, thinking-orbs, metal-fx, voice-glow)",
            "Copyright (c) 2026 Lucas Marques (Hairline)",
            "Copyright (c) 2019-present, VoidZero Inc. and Vite contributors",
            "Copyright (c) 2019 jacksteamdev",
            "Copyright (c) Tailwind Labs, Inc.",
            "Copyright (c) 2020 Jamie Kyle",
          ],
          paragraphs: MIT_TEXT,
        },
        {
          name: "Apache License 2.0",
          appliesTo: "@mediapipe/tasks-vision, its WASM runtime, the Face Landmarker model, and the Paper Shaders code inside metal-fx",
          copyrights: ["Copyright Google LLC and the MediaPipe authors", "Copyright Paper Design, Inc. (Paper Shaders)"],
          paragraphs: [
            "Licensed under the Apache License, Version 2.0. The complete license text is included as LICENSE in the distributed extension and is available at https://www.apache.org/licenses/LICENSE-2.0.",
          ],
        },
        {
          name: "SIL Open Font License 1.1",
          appliesTo: "Geist and Geist Mono",
          copyrights: ["Copyright 2024 The Geist Project Authors"],
          paragraphs: [
            "Licensed under the SIL Open Font License, Version 1.1. The complete license text is shipped beside the fonts as fonts/OFL.txt in the distributed extension and is available at https://openfontlicense.org.",
          ],
        },
      ],
      own: "YouScroll is licensed under the Apache License 2.0; the complete license is included as LICENSE in the distributed extension. The third-party licenses above apply to their respective components and are not replaced by YouScroll’s project license.",
    },
  },
};

// Journal essays completed at the author's request, with further reading.
export const notes = [
  {
    slug: "the-case-for-being-a-generalist",
    title: "The case for being a generalist in a specialist market",
    date: "AUG 2026",
    category: "GENERALIST / CAREER",
    tags: ["Generalist", "Career"],
    excerpt:
      "Depth is what gets rewarded on paper. Range is what actually ships a product when the team is one person.",
    body: [
      "Job titles make work look tidier than it is. There’s a designer, a frontend developer, a backend developer. Then you build something yourself and a single decision touches all three.",
      "Take a settings screen. You need to decide what belongs there, make the controls understandable, save the choices, handle a failed save, and make sure the whole thing still works on a small screen. The feature is only finished when those pieces agree with each other.",
      "That’s the part of being a generalist I like: following a problem far enough to actually solve it. If an interaction feels wrong, I want to look at the layout, the wording, and the code behind it. I don’t want my job title to decide where I stop looking.",
      "There’s a cost, though. You can spread yourself so thin that you’re always starting from scratch. Knowing the names of twenty tools doesn’t help much when you can’t explain why the page is slow. Range still needs a few areas where you’ve done the difficult, repetitive work and built real judgment.",
      "For me, the useful balance is having a strong base and being willing to cross into unfamiliar territory. Go deeper when the problem calls for it. Read the documentation. Ask someone who knows more. Being comfortable across disciplines should make it easier to recognise the limits of your knowledge.",
      "AI can help with that unfamiliar territory. Give it the feature, intended users, and constraints, then ask: “Review this settings screen for usability and implementation issues. Explain each concern and suggest a way to check it.” Use the response to spot questions you missed, then try the interaction and read the relevant documentation. Ask follow-up questions until you can explain the trade-off yourself. That’s more useful than collecting an answer you can’t evaluate.",
      "It can also be awkward to explain on a résumé. A finished product helps: someone can open it, use it, and see how the decisions fit together. The interface, the error states, the small details, the way it holds up after the first click.",
      "I’m happy to specialise for a particular problem. I just want to stay curious enough to notice the problems around it, too.",
    ],
    aiGuidance: {
      do: [
        "Ask AI to explain unfamiliar choices and show a small example.",
        "Check its claims against documentation and a working prototype.",
      ],
      avoid: [
        "Mistaking a convincing explanation for expertise.",
        "Accepting a decision you can’t explain or debug.",
      ],
    },
    resources: [
      {
        title: "Frontend Design — Brad Frost",
        href: "https://bradfrost.com/blog/post/frontend-design/",
        description: "On the work that sits between visual design and frontend development.",
      },
      {
        title: "Why specializing early doesn’t always mean career success — David Epstein",
        href: "https://www.ted.com/talks/david_epstein_why_specializing_early_doesn_t_always_mean_career_success",
        description: "A short talk about exploring different skills and finding where they fit.",
      },
      {
        title: "Prompt engineering for GitHub Copilot — GitHub Docs",
        href: "https://docs.github.com/en/copilot/concepts/prompting-and-context/prompt-engineering",
        description: "How to give an AI assistant useful context, ask specific questions, and check its answers.",
      },
    ],
  },
  {
    slug: "reading-an-unfamiliar-codebase",
    title: "Reading a codebase you’ve never seen in an afternoon",
    date: "JUL 2026",
    category: "CODEBASES",
    tags: ["Codebases"],
    excerpt:
      "A repeatable path from cold repository to first meaningful change, without reading every file.",
    body: [
      "Opening an unfamiliar repository can feel like walking into somebody else’s workshop. Everything has a place. You just don’t know why yet. Reading files alphabetically is unlikely to help.",
      "I’d start by getting the project running. Read the setup instructions, check the scripts and configuration, and use the thing for a few minutes. Pick one ordinary action: opening a page, changing a setting, submitting a form. Now there’s something concrete to trace.",
      "Search for a label you can see on screen, a route, or a request URL. Follow that thread from the interface to the handler, through the data, and back to the result. Keep a small note of the files involved. You’re building a map of one working path, and that map gives the surrounding folders some meaning.",
      "An AI coding assistant with access to the repository can help trace that path. Try: “Trace what happens when this form is submitted. Cite the files and functions involved. Mark anything you can’t confirm, and leave the code unchanged.” Open the references it gives you and run the flow yourself. If its explanation disagrees with what happens, bring back that specific mismatch. A polished summary can still describe a path the application never takes.",
      "When a decision looks odd, check the history before fixing it. A commit message or nearby test may explain the constraint. It might be a workaround for a browser bug, an old API, or a case you haven’t encountered. Sometimes it really is unnecessary. It’s easier to tell after you’ve looked.",
      "Next, test your understanding with a small, reversible change on a local branch. Change a label or add a temporary log. Run the relevant check. If the result surprises you, follow the surprise. That usually teaches more than another half hour of passive reading.",
      "I’d leave the afternoon with a few notes: how to run the project, where the main flow starts, where its data comes from, and what still doesn’t make sense. Keep questions specific enough that another developer can answer them.",
      "Some repositories won’t even build in an afternoon. Aim to understand one path well enough to make a careful change and explain it.",
    ],
    aiGuidance: {
      do: [
        "Trace one real flow; ask for files, functions, and uncertainties.",
        "Run the flow and check the cited code yourself.",
      ],
      avoid: [
        "Refactoring before you understand the existing behaviour.",
        "Trusting architecture summaries without opening the source.",
      ],
    },
    resources: [
      {
        title: "So you want to be a wizard — Julia Evans",
        href: "https://jvns.ca/blog/so-you-want-to-be-a-wizard/",
        description: "An encouraging guide to understanding systems through questions and experiments.",
      },
      {
        title: "Navigating code on GitHub — GitHub Docs",
        href: "https://docs.github.com/en/repositories/working-with-files/using-files/navigating-code-on-github",
        description: "How to follow symbols, definitions, and references in a repository.",
      },
      {
        title: "Best practices for Claude Code — Anthropic",
        href: "https://code.claude.com/docs/en/best-practices",
        description: "Working with repository context, clear task boundaries, and checks the assistant can run.",
      },
    ],
  },
  {
    slug: "what-pixelghost-taught-me-about-scope",
    title: "What building PixelGhost taught me about scope",
    date: "JUN 2026",
    category: "PRODUCTS / EXTENSIONS",
    tags: ["Products", "Extensions"],
    excerpt:
      "Every feature I cut made the product easier to explain, and easier to finish.",
    body: [
      "A design can look close to the finished page and still feel wrong. The spacing is a little off. A heading wraps differently. You keep switching between the mockup and the browser, trying to hold the difference in your head. PixelGhost gives that comparison a place to happen: right on the page.",
      "An overlay reveals a mismatch. A ruler measures it. A screenshot lets you show someone else. Each tool helps with the same review.",
      "The difficult part is that plenty of other ideas sound useful too. A feature can be interesting, technically possible, and still make the product harder to finish. Every new control needs a sensible default, an explanation, and a way to recover when something goes wrong. Those jobs remain after the exciting part of building it is over.",
      "The question I keep coming back to is whether an addition helps someone finish the review they’re already doing. Can they see the problem more clearly? Can they capture it with less effort? Will they know what to do without reading a page of instructions first? Those are more useful questions than whether another tool has the feature.",
      "For planning, I’d give an AI assistant the current review workflow and a shortlist of ideas: “Which additions help someone finish this review? What extra controls, failure cases, and maintenance would each introduce? Suggest what can wait.” That gives you objections to examine before building. Check its assumptions against the actual product and feedback from people using it. An AI-generated priority list doesn’t establish that anyone needs a feature.",
      "PixelGhost now does more than place an image over a webpage. It includes inspection, capture, and device previews. Keeping scope under control has to allow that kind of growth while keeping the everyday path easy to follow. Adding something shouldn’t make the basic comparison harder to reach.",
      "There’s also a difference between cutting scope and leaving work half done. Keyboard controls, clear feedback, and predictable behaviour deserve time. I’d rather spend that time making an existing tool comfortable to use than add another option that needs explaining.",
      "A promising idea can wait. Someone reviewing a page needs the current version to work.",
    ],
    aiGuidance: {
      do: [
        "Give AI the user’s task and a fixed list of ideas.",
        "Ask what each addition costs to build, test, and maintain.",
      ],
      avoid: [
        "Treating AI-generated enthusiasm as evidence of user demand.",
        "Adding features just because the assistant can build them quickly.",
      ],
    },
    resources: [
      {
        title: "Decide When to Stop — Shape Up",
        href: "https://basecamp.com/shapeup/3.5-chapter-14",
        description: "Practical questions for trimming scope while keeping the work useful and complete.",
      },
      {
        title: "Extensions quality guidelines FAQ — Chrome for Developers",
        href: "https://developer.chrome.com/docs/webstore/program-policies/quality-guidelines-faq",
        description: "How a browser extension can support several related features around one clear purpose.",
      },
      {
        title: "Prompt engineering for GitHub Copilot — GitHub Docs",
        href: "https://docs.github.com/en/copilot/concepts/prompting-and-context/prompt-engineering",
        description: "Useful guidance for framing a planning question with a clear goal, constraints, and context.",
      },
    ],
  },
  {
    slug: "small-tools-beat-big-frameworks",
    title: "Small tools beat big frameworks",
    date: "MAY 2026",
    category: "TOOLS",
    tags: ["Tools"],
    excerpt:
      "Notes on staying close to the platform and shipping faster because of it.",
    body: [
      "A small problem can turn into a large project surprisingly quickly. You need to move some data, add a panel, or automate a repetitive step. An hour later, you’re choosing a framework and deciding how plugins might work someday.",
      "I like starting closer to the actual job. What goes in? What should come out? How often will this run, and who will maintain it? Those questions make it easier to tell whether a short script, a browser API, or a larger framework is worth using.",
      "For a small interface, the browser already handles a lot: layout, focus, forms, links, and basic disclosure controls. It’s worth trying those pieces before building replacements. There will still be details to check, especially accessibility and browser support, but the starting point is often smaller than expected.",
      "This is a useful constraint to give an AI coding assistant. Supply the runtime and sample inputs, then ask: “Build the smallest readable solution using built-in capabilities where practical. Explain any dependency. Include examples for normal, empty, and invalid input.” Read the result and run those examples against outputs you’ve checked yourself. If it introduces a plugin system or a generic service layer, ask which current requirement needs it before keeping it.",
      "A tool with clear inputs and a few understandable steps is easier to inspect when it breaks. You can read it, fix it, and move on.",
      "Small code can be a mess too. A few hundred lines of tangled shortcuts won’t become maintainable just because they have no dependencies. Clear names, sensible boundaries, and checks around important behaviour still matter. So does using an established library when the alternative is writing a fragile version yourself.",
      "Frameworks earn their place when they solve work the project actually has. Shared conventions can be helpful for a team. Routing and state can become complicated enough to justify structure. I’m comfortable reaching for that structure once I can explain what it buys.",
      "Until then, I’d rather keep the tool easy to understand. If I return to it six months later, I want to spend my time changing what it does, without first reconstructing the architecture I thought I might need.",
    ],
    aiGuidance: {
      do: [
        "Specify the runtime, inputs, expected outputs, and dependency limits.",
        "Review the code and run examples with independently checked results.",
      ],
      avoid: [
        "Accepting unexplained packages or abstractions for hypothetical needs.",
        "Shipping generated code after testing only the happy path.",
      ],
    },
    resources: [
      {
        title: "Yagni — Martin Fowler",
        href: "https://martinfowler.com/bliki/Yagni.html",
        description: "Why speculative features have a cost, and why simplifying still leaves room for good design.",
      },
      {
        title: "Choose Boring Technology — Dan McKinley",
        href: "https://mcfunley.com/choose-boring-technology",
        description: "A useful way to weigh new tools against the attention and maintenance they require.",
      },
      {
        title: "Best practices for Claude Code — Anthropic",
        href: "https://code.claude.com/docs/en/best-practices",
        description: "How to specify constraints and give a coding assistant concrete ways to verify its work.",
      },
    ],
  },
] as const;

export const traits = [
  {
    number: "01",
    title: "Stay curious.",
    symbol: "↗",
    description:
      "Read the source. Ask the next question. Understand the problem before reaching for a familiar solution.",
  },
  {
    number: "02",
    title: "Care a little too much.",
    symbol: "✳",
    description:
      "The edge case. The awkward breakpoint. The almost-right interaction. That’s where the real work happens.",
  },
  {
    number: "03",
    title: "Say it straight.",
    symbol: "↔",
    description:
      "Clear thinking, honest trade-offs, and plain language. Good collaboration doesn’t need a layer of jargon.",
  },
  {
    number: "04",
    title: "Make less, better.",
    symbol: "−",
    description:
      "Find the smallest thing that solves the problem. Ship it, learn from it, and keep making it better.",
  },
] as const;
