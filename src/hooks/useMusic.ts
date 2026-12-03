import { useQuery } from "@tanstack/react-query";
import { musicRepository } from "../repositories/musicRepository";

export function useTracks(term: string) {
  return useQuery({
    queryKey: ["music", "tracks", term],
    queryFn: ({ signal }) => musicRepository.searchTracks(term, signal),
    enabled: term.trim().length > 0,
  });
}


export function useSavedTracks(ids: number[]) {
  const sortedIds = [...new Set(ids)].sort((a, b) => a - b);

  return useQuery({
    queryKey: ["music", "saved", sortedIds],
    queryFn: ({ signal }) =>
      musicRepository.getTracksByIds(sortedIds, signal),
    enabled: sortedIds.length > 0,
  });
}

export function useTrack(id: number) {
  return useQuery({
    queryKey: ["music", "track", id],
    queryFn: ({ signal }) => musicRepository.getTrack(id, signal),
    enabled: Number.isInteger(id) && id > 0,
  });
}

export function useArtistDetails(id: number) {
  return useQuery({
    queryKey: ["music", "artist", id],
    queryFn: ({ signal }) => musicRepository.getArtistDetails(id, signal),
    enabled: Number.isInteger(id) && id > 0,
  });
}
