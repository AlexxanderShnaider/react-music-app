import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoritesStore {
  favoriteIds: number[];
  toggleFavorite: (id: number) => void;
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    set => ({
      favoriteIds: [],

      toggleFavorite: id =>
        set(state => ({
          favoriteIds: state.favoriteIds.includes(id)
            ? state.favoriteIds.filter(item => item !== id)
            : [...state.favoriteIds, id],
        })),
    }),
    {
      name: "music-favorites",
      partialize: state => ({
        favoriteIds: state.favoriteIds,
      }),
    }
  )
);
