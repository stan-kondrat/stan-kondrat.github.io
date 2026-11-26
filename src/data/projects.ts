// Custom tiles for the home page Projects grid: entries with no post behind
// them (internal pages, external URLs, repos). Projects that have a post get
// their tile from the post's `project:` frontmatter (see content.config.ts),
// so nothing is duplicated here. Custom tiles are shown after the posts.

export interface CustomProject {
  name: string;
  description: string;
  /** Any internal path, external URL or repo. */
  link: string;
  /** Badge on the tile. */
  kind: "opensource" | "service";
  /** Small labels shown on the tile. */
  tags?: string[];
  /** Path to an image/SVG in /public; omit for an initials tile. */
  icon?: string;
}

export const CUSTOM_PROJECTS: CustomProject[] = [
  {
    name: "Beauty Salon App",
    description: "Branded booking app for salons, live in 2 weeks",
    link: "/beauty-salon-app-development/",
    kind: "service",
    tags: ["mobile", "app"],
    icon: "/assets/projects/beauty-salon.svg",
  },
];
