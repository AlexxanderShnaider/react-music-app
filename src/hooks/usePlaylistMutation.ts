import { useMutation } from "@tanstack/react-query";
import {
  usePlaylistStore,
  type PlaylistCommand,
} from "../stores/playlistStore";

export function usePlaylistMutation() {
  return useMutation({
    mutationFn: (command: PlaylistCommand) =>
      usePlaylistStore.getState().apply(command),

    networkMode: "always",
    retry: false,
  });
}
