import { create } from "zustand";
import type { Playlist } from "../models/playlist";
import { playlistRepository } from "../repositories/playlistRepository";

export type PlaylistCommand =
  | {
      type: "save";
      id?: string;
      name: string;
      description: string;
    }
  | {
      type: "delete";
      id: string;
    }
  | {
      type: "addTrack";
      id: string;
      trackId: number;
    }
  | {
      type: "removeTrack";
      id: string;
      trackId: number;
    };

interface PlaylistStore {
  playlists: Playlist[];
  status: "idle" | "loading" | "ready" | "error";
  error: string | null;
  isSaving: boolean;

  load: () => Promise<void>;
  apply: (command: PlaylistCommand) => Promise<void>;
}

function applyCommand(
  playlists: Playlist[],
  command: PlaylistCommand
): Playlist[] {
  if (command.type === "save" && !command.id) {
    return [
      ...playlists,
      {
        id: crypto.randomUUID(),
        name: command.name,
        description: command.description,
        trackIds: [],
        createdAt: new Date().toISOString(),
      },
    ];
  }

  if (!playlists.some(item => item.id === command.id)) {
    throw new Error("Playlist not found");
  }

  switch (command.type) {
    case "save":
      return playlists.map(item =>
        item.id === command.id
          ? {
              ...item,
              name: command.name,
              description: command.description,
            }
          : item
      );

    case "delete":
      return playlists.filter(item => item.id !== command.id);

    case "addTrack":
      return playlists.map(item =>
        item.id === command.id &&
        !item.trackIds.includes(command.trackId)
          ? {
              ...item,
              trackIds: [...item.trackIds, command.trackId],
            }
          : item
      );

    case "removeTrack":
      return playlists.map(item =>
        item.id === command.id
          ? {
              ...item,
              trackIds: item.trackIds.filter(
                id => id !== command.trackId
              ),
            }
          : item
      );
  }
}

export const usePlaylistStore = create<PlaylistStore>()(
  (set, get) => ({
    playlists: [],
    status: "idle",
    error: null,
    isSaving: false,

    load: async () => {
      if (
        get().status === "loading" ||
        get().status === "ready"
      ) {
        return;
      }

      set({ status: "loading", error: null });

      try {
        const playlists = await playlistRepository.getAll();

        set({
          playlists,
          status: "ready",
        });
      } catch (error) {
        set({
          status: "error",
          error: error instanceof Error
            ? error.message
            : "Failed to load playlists",
        });
      }
    },

    apply: async command => {
      if (get().status !== "ready") {
        throw new Error("Playlists are not ready");
      }

      if (get().isSaving) {
        throw new Error("Another operation is in progress");
      }

      set({ isSaving: true });

      try {
        const playlists = applyCommand(
          get().playlists,
          command
        );

        await playlistRepository.saveAll(playlists);

        set({ playlists });
      } finally {
        set({ isSaving: false });
      }
    },
  })
);
