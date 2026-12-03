import { Link, useParams } from "react-router-dom";
import { usePlaylistStore } from "../stores/playlistStore";
import { usePlaylistMutation } from "../hooks/usePlaylistMutation";
import SavedTrackList from "../components/SavedTrackList";
import StatusMessage from "../components/StatusMessage";

export default function PlaylistPage() {
  const { id } = useParams();

  const playlist = usePlaylistStore(
    state => state.playlists.find(item => item.id === id)
  );

  const status = usePlaylistStore(state => state.status);
  const error = usePlaylistStore(state => state.error);
  const load = usePlaylistStore(state => state.load);
  const isSaving = usePlaylistStore(state => state.isSaving);

  const mutation = usePlaylistMutation();

  if (status === "idle" || status === "loading") {
    return <StatusMessage message="Loading playlist..." />;
  }

  if (status === "error") {
    return (
      <StatusMessage
        message={error ?? "Failed to load playlist"}
        onRetry={() => void load()}
      />
    );
  }

  if (!playlist) {
    return (
      <section>
        <StatusMessage message="Playlist not found." />
        <Link to="/playlists" className="underline">
          Back to playlists
        </Link>
      </section>
    );
  }

  return (
    <section>
      <Link to="/playlists" className="mb-6 inline-block underline">
        Back to playlists
      </Link>

      <h1 className="mb-2 text-3xl font-bold">
        {playlist.name}
      </h1>

      <p className="mb-2">{playlist.description}</p>

      <p className="mb-6 text-slate-500">
        {playlist.trackIds.length} tracks
      </p>

      {mutation.isError && (
        <StatusMessage
          message={mutation.error.message}
          onRetry={() => {
            if (mutation.variables) {
              mutation.mutate(mutation.variables);
            }
          }}
        />
      )}

      {mutation.isSuccess && (
        <p role="status" className="mb-4 text-green-600">
          Track removed.
        </p>
      )}

      <Link to="/" className="mb-6 inline-block underline">
        Find tracks
      </Link>

      <SavedTrackList
        ids={playlist.trackIds}
        emptyMessage="This playlist is empty."
        renderActions={trackId => (
          <button
            type="button"
            disabled={isSaving || mutation.isPending}
            onClick={() =>
              mutation.mutate({
                type: "removeTrack",
                id: playlist.id,
                trackId,
              })
            }
            className="rounded border px-3 py-2 text-sm disabled:opacity-40"
          >
            {mutation.isPending ? "Saving..." : "Remove from playlist"}
          </button>
        )}
      />
    </section>
  );
}
