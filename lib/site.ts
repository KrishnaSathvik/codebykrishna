// Everything about the accounts lives here. Change a handle once and it updates everywhere.
export const site = {
  name: "Code by Krishna",
  url: "https://www.codebykrishna.com",
  youtubeChannelId: "UCL0HDbG0YFuwWKa6jxqOrIw",
  mediumUser: "codebykrishna",
  devUser: "codebykrishna",
};

export type Social = { key: string; name: string; handle?: string; href: string; bg: string };

export const socials: Social[] = [
  { key: "instagram", name: "Instagram", handle: "@codebykrishna", href: "https://www.instagram.com/codebykrishna/", bg: "linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)" },
  { key: "tiktok", name: "TikTok", handle: "@codebykrishna", href: "https://www.tiktok.com/@codebykrishna", bg: "#000" },
  { key: "youtube", name: "YouTube", handle: "@code.by.krishna", href: "https://www.youtube.com/@code.by.krishna", bg: "#FF0033" },
  { key: "medium", name: "Medium", handle: "@codebykrishna", href: "https://medium.com/@codebykrishna", bg: "#000" },
  { key: "dev", name: "DEV", handle: "codebykrishna", href: "https://dev.to/codebykrishna", bg: "#0a0a0a" },
  { key: "email", name: "Email", href: "mailto:hello@codebykrishna.com", bg: "#f08c00" },
];
