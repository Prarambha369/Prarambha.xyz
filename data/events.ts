// Events and community activity. Facts here are restated from the event
// sites/repos (Daydream: daydream.hackclub.com/butwal for the venue and my LinkedIn post
// for the dates, which the site lists wrong; HackDay: the hackday
// repo's src/data/event.ts) and from data/experience.ts. Only events with a
// verified date and venue carry startDate/venue, and only those are emitted
// as schema.org Event structured data.
//
// Images: entries with `placeholder: true` use a generated graphic
// (public/events/*.svg). To use a real photo, drop it into public/events/ and point `image` at it,
// then set `placeholder: false` and write a real `imageAlt`.

export interface EventOrg {
  name: string;
  url?: string;
  /** One of my own organizations; links the event to its site-wide schema node (lib/seo.ts ORGS). */
  ref?: "butwal-hacks" | "nextera-development";
}

export interface EventItem {
  id: string;
  title: string;
  /** Human-readable date, shown on the card. */
  dateLabel: string;
  /** ISO date(s); only set when verified. */
  startDate?: string;
  endDate?: string;
  /** Venue name; only set when verified. */
  venue?: string;
  city: string;
  role: string;
  /** True when I was one of the organizers (adds me as a Person organizer in structured data). */
  iOrganized: boolean;
  organizers: EventOrg[];
  /** Main partners/sponsors, as listed on the event's own site. */
  sponsors?: EventOrg[];
  description: string;
  highlights: string[];
  url?: string;
  image: string;
  imageAlt: string;
  placeholder: boolean;
  featured?: boolean;
  /** Not happened yet: shows an "Upcoming" badge and a registration CTA. */
  upcoming?: boolean;
  /** Label for the event link, e.g. "Pre-register". Defaults to "Event site". */
  ctaLabel?: string;
  /** My LinkedIn post about the event. */
  postUrl?: string;
  /** Extra photos shown as thumbnails under the description; open in an in-page viewer. */
  gallery?: { src: string; alt: string }[];
}

export const events: EventItem[] = [
  {
    id: "cyberutsav-lumbini-2027",
    title: "CyberUtsav Lumbini",
    dateLabel: "January 15–17, 2027",
    startDate: "2027-01-15",
    endDate: "2027-01-17",
    city: "Butwal, Nepal",
    role: "Co-organizer",
    iOrganized: true,
    organizers: [{ name: "CyberUtsav", url: "https://cyberutsav.com" }, { name: "Butwal Hacks", url: "https://butwalhacks.com", ref: "butwal-hacks" }],
    description:
      "Free, 3-day student hackathon in Butwal: the Lumbini Provincial Chapter of Nepal's biggest student hackathon. Teams of 3; winners get direct entry to the Kathmandu Grand Finale. Venue to be announced.",
    highlights: ["Free entry", "3 days", "Teams of 3", "Grand Finale entry"],
    url: "https://cyberutsavlumbini.butwalhacks.com",
    image: "/projects/cyberutsav-lumbini-banner.webp",
    imageAlt: "CyberUtsav Lumbini website: free 3-day student hackathon in Butwal, January 15–17, 2027",
    placeholder: false,
    featured: true,
    upcoming: true,
    ctaLabel: "Pre-register",
  },
  {
    id: "hackday-butwal",
    title: "HackDay Butwal",
    dateLabel: "January 17, 2026",
    startDate: "2026-01-17",
    venue: "Lumbini World School",
    city: "Butwal, Nepal",
    role: "Organizer",
    iOrganized: true,
    organizers: [{ name: "Butwal Hacks", url: "https://butwalhacks.com", ref: "butwal-hacks" }],
    sponsors: [
      { name: "Major League Hacking", url: "https://mlh.io" },
      { name: "Google Gemini", url: "https://gemini.google.com" },
      { name: "iCAN Education Services" },
    ],
    description:
      "One-day, beginner-friendly student hackathon run with Major League Hacking and Google Gemini. Theme: Creativity with caffeine.",
    highlights: ["50 university students", "Major League Hacking", "Google Gemini", "₹22,221+ prize pool"],
    url: "https://hackday.butwalhacks.com",
    postUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7421386240823910400/",
    image: "/events/hackday-butwal.webp",
    imageAlt: "Students working on laptops at their tables during HackDay Butwal",
    placeholder: false,
    gallery: [
      { src: "/events/hackday-butwal-wall.webp", alt: "An attendee in front of the HackDay Butwal sponsor wall" },
      { src: "/events/hackday-butwal-hacking.webp", alt: "Two participants coding side by side at HackDay Butwal" },
      { src: "/events/hackday-butwal-demo.webp", alt: "Two people at the podium with a laptop at HackDay Butwal" },
    ],
    featured: true,
  },
  {
    id: "daydream-butwal",
    title: "Daydream Butwal",
    dateLabel: "October 17–18, 2025",
    startDate: "2025-10-17",
    endDate: "2025-10-18",
    venue: "Arambha Resort",
    city: "Butwal, Nepal",
    role: "Organizer",
    iOrganized: true,
    organizers: [{ name: "Butwal Hacks", url: "https://butwalhacks.com", ref: "butwal-hacks" }, { name: "Hack Club", url: "https://hackclub.com" }],
    description:
      "24-hour game jam for high-school and upper-middle-school students, the Butwal edition of Hack Club's global Daydream.",
    highlights: ["24-hour game jam", "42 teens", "Hack Club Daydream"],
    url: "https://daydream.hackclub.com/butwal",
    postUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7397914814150492160/",
    image: "/events/daydream-butwal.webp",
    imageAlt: "A participant standing in front of the Daydream Butwal 2025 banner",
    placeholder: false,
    gallery: [
      { src: "/events/daydream-butwal-prizes.webp", alt: "Medals and prizes laid out on a red table at Daydream Butwal" },
      { src: "/events/daydream-butwal-laptop.webp", alt: "A sticker-covered laptop with Hack Club and open-source stickers at Daydream Butwal" },
      { src: "/events/daydream-butwal-team.webp", alt: "Two attendees at Daydream Butwal, one in a GitHub Campus Expert shirt" },
    ],
    featured: true,
  },
  {
    id: "hack4safety-2083",
    title: "Hack4Safety 2083",
    dateLabel: "2026",
    venue: "Butwal Training Center",
    city: "Butwal, Nepal",
    role: "Core organizer",
    iOrganized: true,
    organizers: [{ name: "Lumbini Province Police" }],
    description:
      "Nepal's first government hackathon, presented by Lumbini Province Police: a 36-hour sprint at Butwal Training Center on cybercrime, emergency response and public safety. As a core organizer, I advised the police officers on how to run the hackathon.",
    highlights: ["~80 participants", "36-hour sprint", "Government hackathon", "Public safety"],
    postUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7482231928067158016/",
    image: "/events/hack4safety-2083.webp",
    imageAlt: "Hack4Safety 2083 organizers and participants on stage in front of the event banners",
    placeholder: false,
    gallery: [
      { src: "/events/hack4safety-2083-sign.webp", alt: "Hack4Safety 2083 Lumbini Province Police Hackathon sign at Butwal Training Center" },
      { src: "/events/hack4safety-2083-award.webp", alt: "A Lumbini Province Police officer presenting a memento at Hack4Safety 2083" },
      { src: "/events/hack4safety-2083-stage.webp", alt: "Lumbini Province Police officers on stage at the Hack4Safety 2083 opening" },
    ],
    featured: true,
  },
  {
    id: "ubucon-asia-2025",
    title: "UbuCon Asia 2025",
    dateLabel: "August 30–31, 2025",
    startDate: "2025-08-30",
    endDate: "2025-08-31",
    venue: "St. Xavier's College",
    city: "Kathmandu, Nepal",
    role: "Bid supporter & volunteer",
    iOrganized: false,
    organizers: [
      { name: "GNOME Nepal", url: "https://nepal.gnome.org" },
      { name: "Ubuntu Nepal" },
    ],
    description:
      "Asia's Ubuntu community conference, held in Kathmandu. I was listed on the 2024 bid team that brought it to Nepal, then volunteered on-site helping run the event.",
    highlights: ["Kathmandu bid team", "Volunteer", "Ubuntu", "Open source"],
    url: "https://2025.ubucon.asia",
    postUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7374569061478916096/",
    image: "/events/ubucon-asia-2025.webp",
    imageAlt: "Prarambha with the UbuCon Asia 2025 volunteer team in front of the Canonical Ubuntu sponsor wall",
    placeholder: false,
    gallery: [
      { src: "/events/ubucon-asia-2025-booth.webp", alt: "Volunteers at the Canonical Ubuntu booth at UbuCon Asia 2025" },
      { src: "/events/ubucon-asia-2025-crowd.webp", alt: "UbuCon Asia 2025 attendees and volunteers in a group photo at St. Xavier's College" },
      { src: "/events/ubucon-asia-2025-tea.webp", alt: "Volunteers serving tea to attendees under the UbuCon Asia 2025 banner" },
      { src: "/events/ubucon-asia-2025-bid.webp", alt: "UbuCon Asia 2025 Kathmandu bid team list on Launchpad, with Prarambha Bashyal's entry highlighted" },
    ],
  },
  {
    id: "gnome-pizza-party",
    title: "GNOME Nepal × PizzaDAO Pizza Party",
    dateLabel: "2025",
    city: "Butwal, Nepal",
    role: "Co-host",
    iOrganized: true,
    organizers: [{ name: "GNOME Nepal", url: "https://nepal.gnome.org" }, { name: "PizzaDAO", url: "https://www.pizzadao.xyz" }],
    description:
      "Butwal's stop on PizzaDAO's 5th Global Pizza Party, co-hosted with GNOME Nepal: pizza and open-source talk with local students and developers.",
    highlights: ["5th Global Pizza Party", "GNOME Nepal", "PizzaDAO", "Community"],
    image: "/events/pizza-party.webp",
    imageAlt: "Around twenty attendees around a pizza table in front of the PizzaDAO 5th Global Pizza Party 2025 poster",
    placeholder: false,
    gallery: [
      { src: "/events/pizza-party-selfie.webp", alt: "Selfie with attendees and four pizzas at the GNOME Nepal × PizzaDAO party" },
    ],
  },
  {
    id: "hack-club-workshops",
    title: "Hack Club Butwal workshops",
    dateLabel: "April – September 2025",
    city: "Butwal, Nepal",
    role: "Club president & founder",
    iOrganized: true,
    organizers: [{ name: "Hack Club Butwal" }, { name: "Hack Club", url: "https://hackclub.com" }],
    description:
      "Hands-on workshops for beginner developers at the Hack Club Butwal student chapter, including Boba, Swirl and HackCraft.",
    highlights: ["Boba", "Swirl", "HackCraft"],
    image: "/events/hack-club-butwal.webp",
    imageAlt: "Hack Club Butwal members in school uniform posing together in a classroom",
    placeholder: false,
    gallery: [
      { src: "/events/hack-club-butwal-app-dev.webp", alt: "A Hack Club Butwal member leading an app development session in the computer lab" },
      { src: "/events/hack-club-butwal-git.webp", alt: "Git and GitHub workshop at Hack Club Butwal, with a member presenting from a laptop" },
    ],
  },
];

export const featuredEvents = events.filter((e) => e.featured);
