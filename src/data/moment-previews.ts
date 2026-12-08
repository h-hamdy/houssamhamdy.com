export interface MomentPreview {
  slug: string;
  title: string;
  storyUrl?: string;
  postUrl?: string;
  postLabel?: string;
  date?: string;
  location?: string;
  paragraphs?: readonly string[];
  cover: string;
  coverAlt: string;
}

// Photo previews remain visible while the corresponding MDX stories are authored.
export const momentPreviews: readonly MomentPreview[] = [
  {
    slug: "toubkal",
    title: "Reaching the summit together",
    location: "Toubkal summit · 4,167 m closer to the clouds",
    storyUrl: "/about/moments/toubkal",
    paragraphs: [
      "One of my favourite memories with the GoMobile team was our trip to Mount Toubkal. It was a chance to step away from our usual work environment, challenge ourselves, and experience teamwork in a completely different setting.",
      "The climb wasn't easy, but encouraging each other and finally reaching the summit together made it an experience worth remembering.",
    ],
    cover: "/moments/toubkal.jpeg",
    coverAlt: "The team at the Toubkal summit holding a GoMobile banner.",
  },
  {
    slug: "royal-air-maroc",
    title: "RAM — Digital Open Innovation",
    postUrl: "https://lnkd.in/p/eqUtvRSg",
    date: "2025-06",
    paragraphs: [
      "In June 2025, I had the opportunity to participate alongside the GoMobile team in the fourth edition of Royal Air Maroc's Digital Open Innovation programme. We spent three intense days working closely with RAM's teams, exchanging ideas, tackling technical challenges, and refining our AI-powered voice solution to improve the passenger experience.",
      "All that effort paid off when GoMobile was selected among the winning companies to implement its solution with Royal Air Maroc. What made this experience even more special was seeing something we worked on together go beyond the competition and become a real production solution.",
      "It was three days full of learning, collaboration, and great memories with an amazing team. Definitely a moment I'm proud to have been part of.",
    ],
    cover: "/moments/royal-air-maroc.webp",
    coverAlt: "The team at the Royal Air Maroc Digital Open Innovation event.",
  },
  {
    slug: "gomobile-team",
    title: "48 hours with the GoMobile team",
    postUrl: "https://lnkd.in/p/ewRgFCwV",
    date: "2025-05",
    location: "Morocco",
    paragraphs: [
      "One of my favourite memories at GoMobile was a 48-hour internal hackathon, where we came together as a team to solve a problem within a limited timeframe. Two days of brainstorming, exchanging ideas, coding, and figuring things out together until we finally made it work.",
      "GoMobile itself has an inspiring story. Founded in Morocco in 2013 without external funding, the company grew through years of experimentation and resilience, reaching a milestone of 65 million calls made for its clients.",
      "Being part of this journey taught me a lot, both technically and personally. I'm proud of what we accomplished together and grateful for the people I had the opportunity to work with.",
    ],
    cover: "/moments/gomobile-team.jpg",
    coverAlt: "The GoMobile team gathered for a group photo in the office.",
  },
  {
    slug: "a-day-to-remember",
    title: "Meeting Stephen Wolfram",
    postUrl: "https://lnkd.in/p/exKMKC9V",
    date: "2023-02",
    location: "UM6P, Benguerir",
    paragraphs: [
      "Back in 2023, while I was studying at 1337, Stephen Wolfram visited UM6P during Science Week. I attended his conference and was lucky enough to have a conversation with him afterwards about computer science.",
      "What stuck with me was how humble and approachable he was, despite his vast knowledge and contributions to the field. We talked, exchanged ideas, and he even gave me a signed copy of his book, Metamathematics.",
      "I still have the book today, and it's a nice reminder of a conversation I never expected to have.",
    ],
    cover: "/moments/a-day-to-remember.jpg",
    coverAlt: "Houssam with Stephen Wolfram at UM6P, holding a signed copy of Metamathematics.",
  },
];
