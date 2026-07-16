import { defineCollection, z } from "astro:content";

const reviews = defineCollection({
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),

    rating: z.number(),
    price: z.string(),

    website: z.string().url(),
    logo: z.string(),

    featured: z.boolean().default(false),

    publishedDate: z.coerce.date(),

    pros: z.array(z.string()),
    cons: z.array(z.string()),
    bestFor: z.array(z.string()),
  }),
});

export const collections = {
  reviews,
};