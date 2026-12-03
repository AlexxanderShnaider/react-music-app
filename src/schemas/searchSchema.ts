import { z } from "zod";

export const searchSchema = z.object({
  term: z.string()
    .trim()
    .min(2, "Enter at least 2 characters")
    .max(100, "Search term is too long"),
});

export type SearchValues = z.infer<typeof searchSchema>;
