import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

const posts = defineCollection({
  loader: glob({ base: "./src/content/posts", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    categories: z.string(),
    tags: z.string(),
    excerpt: z.string(), //.optional(),
    // Present => the post is shown as a tile in the home page Projects grid.
    project: z
      .object({
        name: z.string(),
        description: z.string(),
        icon: z.string().optional(), // no icon => initials tile
        kind: z.enum(["opensource", "service"]).default("opensource"),
      })
      .optional(),
  }),
});

export const collections = { posts };
