import { useState } from "react";
import { Link } from "react-router-dom";
import { useFavoritesStore } from "../stores/favoritesStore";
import { usePlaylistStore } from "../stores/playlistStore";
import { usePlaylistMutation } from "../hooks/usePlaylistMutation";

interface Props {
  trackId: number;
}

export default function TrackActions({ trackId }: Props) {
  const [playlistId, setPlaylistId] = useState("");

  const isFavorite = useFavoritesStore(
    state => state.favoriteIds.includes(trackId)
  );

  const toggleFavorite = useFavoritesStore(
    state => state.toggleFavorite
  );

  const playlists = usePlaylistStore(state => state.playlists);
  const status = usePlaylistStore(state => state.status);
  const isSaving = usePlaylistStore(state => state.isSaving);

  const mutation = usePlaylistMutation();

  const selectedPlaylist = playlists.find(
    item => item.id === playlistId
  );

  const alreadyAdded =
    selectedPlaylist?.trackIds.includes(trackId) ?? false;

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        aria-pressed={isFavorite}
        onClick={() => toggleFavorite(trackId)}
        className="rounded-lg border px-3 py-2 text-sm font-medium aria-pressed:bg-accent-soft aria-pressed:text-accent-ink"
      >
        {isFavorite ? "Remove from favorites" : "Add to favorites"}
      </button>

      {status === "ready" && playlists.length > 0 && (
        <>
          <select
            aria-label="Select playlist"
            value={selectedPlaylist ? playlistId : ""}
            onChange={event => {
              setPlaylistId(event.target.value);
              mutation.reset();
            }}
            disabled={mutation.isPending}
            className="min-w-0 rounded-lg border p-2 text-sm"
          >
            <option value="">Select playlist</option>

            {playlists.map(playlist => (
              <option key={playlist.id} value={playlist.id}>
                {playlist.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            disabled={
              !selectedPlaylist ||
              alreadyAdded ||
              isSaving ||
              mutation.isPending
            }
            onClick={() =>
              mutation.mutate({
                type: "addTrack",
                id: playlistId,
                trackId,
              })
            }
            className="rounded-lg bg-accent px-3 py-2 text-sm text-white disabled:opacity-40"
          >
            {mutation.isPending
              ? "Adding..."
              : alreadyAdded
                ? "Already in playlist"
                : "Add to playlist"}
          </button>
        </>
      )}

      {status === "ready" && playlists.length === 0 && (
        <Link to="/playlists" className="text-sm underline">
          Create a playlist
        </Link>
      )}

      {status === "error" && (
        <Link to="/playlists" className="text-sm underline">
          Playlist storage unavailable
        </Link>
      )}

      {mutation.isError && (
        <p role="alert" className="text-sm text-danger">
          {mutation.error.message}
        </p>
      )}

      {mutation.isSuccess && (
        <p role="status" className="text-sm text-positive">
          Track added to playlist.
        </p>
      )}
    </div>
  );
}
