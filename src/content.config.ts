import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const notes = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/notes" }),
  schema: z.object({
    title: z.string().min(1),
    folder: z.string().min(1),
    order: z.number().default(1000),
    tags: z.array(z.string()).default([]),
    created: z.iso.date(),
    updated: z.iso.date(),
    pdf: z.string().default(""),
    summary: z.string().default(""),
    unfinished: z.string().optional(),
  }),
});

export const collections = { notes };
