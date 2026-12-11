// Prompt packs. To add a new pack, copy one object below, change it, and push.
// Logos live in /public/logos. Each prompt can use one or more logos.

export type Prompt = {
  title: string;
  hook: string;
  tagline: string;
  color: string;
  logos: string[];
  text: string;
};

export type Pack = {
  slug: string;
  titleTop: string;
  titleBottom: string;
  summary: string;
  label: string;
  published: string;
  seoTitle?: string;
  seoDescription?: string;
  cover: string[];
  howTo: string[];
  tips: { title: string; text: string }[];
  prompts: Prompt[];
};

export const packs: Pack[] = [
  {
    slug: "ai-wrapped-2026",
    titleTop: "What if your whole year",
    titleBottom: "had a Wrapped?",
    summary:
      "Spotify, Netflix, YouTube, Google, AI and Life editions. Copy one, paste it into ChatGPT, Claude or Gemini, and see your 2026.",
    label: "6 prompts",
    published: "2026-12-04",
    seoTitle: "2026 Wrapped prompts for ChatGPT, Claude, and Gemini",
    seoDescription:
      "Six prompts that turn your year into a Wrapped: Spotify, Netflix, YouTube, Google, ChatGPT, and life. Copy one into ChatGPT, Claude, or Gemini.",
    cover: ["/logos/spotify.svg", "/logos/netflix.svg", "/logos/youtube.svg", "/logos/google.svg", "/logos/chatgpt.png", "/brand/pip.png"],
    howTo: [
      "Open the AI app you use most, with memory on.",
      "Pick an edition and tap Copy prompt.",
      "Paste, send, and screenshot the best bits.",
    ],
    tips: [
      { title: "New to your AI?", text: "Tell it a few things that happened this year first, then paste the prompt." },
      { title: "Using Claude or Gemini?", text: "Swap \"ChatGPT Wrapped\" for your app's name in prompt 5." },
      { title: "Check before you share", text: "Recaps can mention private stuff. Read it before you post a screenshot." },
    ],
    prompts: [
      {
        title: "Spotify Wrapped",
        hook: "What if your thoughts had a playlist?",
        tagline: "Your year, but make it music.",
        color: "#1DB954",
        logos: ["/logos/spotify.svg"],
        text: "If you were Spotify Wrapped, what would my 2026 look like? Based on our past conversations, reveal my top emotional genres, most-played thoughts, biggest moments, album of the year and listening personality. Make it funny, personal and visually creative.",
      },
      {
        title: "Netflix Wrapped",
        hook: "Would anyone binge-watch your life?",
        tagline: "Your life. Your plot twists. Your season finale.",
        color: "#E50914",
        logos: ["/logos/netflix.svg"],
        text: "If Netflix turned my life in 2026 into an original series, what would it look like? Based on our past conversations, give it a title, genre, episode list, biggest plot twists, main character arc, season rating and a teaser for 2027. Make it cinematic, funny and honest.",
      },
      {
        title: "YouTube Wrapped",
        hook: "What if your life was a YouTube channel?",
        tagline: "The highlights, chaos and everything in between.",
        color: "#FF0033",
        logos: ["/logos/youtube.svg"],
        text: "If my life were a YouTube channel, what would my 2026 Recap look like? Based on our past conversations, reveal my top categories, fictional viral video titles, recurring obsessions, funniest moments, biggest achievements and creator personality. End with a recommended video for my 2027.",
      },
      {
        title: "Google Wrapped",
        hook: "How curious or chaotic were you this year?",
        tagline: "Your curiosity, exposed.",
        color: "#4285F4",
        logos: ["/logos/google.svg"],
        text: "If my curiosity had a Google Year in Search, what would my 2026 look like? Based on our past conversations, reveal my recurring questions, biggest rabbit holes, weirdest curiosities, unexpected interests, obsessions and unanswered questions. Make it funny and surprisingly personal.",
      },
      {
        title: "ChatGPT Wrapped",
        hook: "How well does your AI actually know you?",
        tagline: "The one that might feel a little too accurate.",
        color: "#10A37F",
        logos: ["/logos/chatgpt.png", "/logos/claude.png", "/logos/gemini.png"],
        text: "Create my personal ChatGPT Wrapped for 2026 based on everything you genuinely remember from our conversations. Reveal my top topics, signature phrases, funniest habits, achievements, challenges, personality traits and unexpected patterns. End with a personal message about my year.",
      },
      {
        title: "Life Wrapped: Unfiltered",
        hook: "Are you ready to be called out?",
        tagline: "No generic motivation. Just your year.",
        color: "#F08C00",
        logos: ["/brand/pip.png"],
        text: "Based on our past conversations, create my unfiltered 2026 Life Wrapped. Reveal my funniest contradictions, recurring habits, unnecessary obsessions, biggest wins, lessons and character development. Roast me playfully, without being cruel, and give my year a title that perfectly captures it.",
      },
    ],
  },
];

export const getPack = (slug: string) => packs.find((p) => p.slug === slug);
