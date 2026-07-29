import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Collection « blog » : c'est ici que le Pinterest Content Hub pousse ses
 * fichiers .mdx. Le schéma reprend exactement le frontmatter produit par
 * lib/publish/mdx.ts du Hub.
 */
const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    slug: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    image: z.string().optional(),
    tags: z.array(z.string()).default([]),
    lang: z.string().default("fr"),
  }),
});

export const collections = { blog };
