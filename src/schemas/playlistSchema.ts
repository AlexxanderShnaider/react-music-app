import { z } from "zod";

export const playlistSchema = z.object({
  name: z.string()
    .trim()
    .min(2, "Enter at least 2 characters")
    .max(60, "Playlist name is too long"),

  description: z.string()
    .trim()
    .max(250, "Description is too long"),
});

export type PlaylistValues = z.infer<typeof playlistSchema>;
