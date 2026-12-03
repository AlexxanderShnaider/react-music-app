import { useState } from "react";
import { Link } from "react-router-dom";
import { usePlaylistStore } from "../stores/playlistStore";
import { usePlaylistMutation } from "../hooks/usePlaylistMutation";
import PlaylistForm from "../components/PlaylistForm";
import StatusMessage from "../components/StatusMessage";

export default function PlaylistsPage() {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const playlists = usePlaylistStore(state => state.playlists);
  const status = usePlaylistStore(state => state.status);
  const error = usePlaylistStore(state => state.error);
  const load = usePlaylistStore(state => state.load);
  const isSaving = usePlaylistStore(state => state.isSaving);

  const mutation = usePlaylistMutation();

  if (status === "idle" || status === "loading") {
    return <StatusMessage message="Loading playlists..." />;
  }

  if (status === "error") {
    return (
      <StatusMessage
        message={error ?? "Failed to load playlists"}
        onRetry={() => void load()}
      />
    );
  }

  const editingPlaylist = playlists.find(
    item => item.id === editingId
  );

  function deletePlaylist(id: string) {
    setMessage("");

    mutation.mutate(
      { type: "delete", id },
      {
        onSuccess: () => {
          if (editingId === id) {
            setEditingId(null);
          }

          setMessage("Playlist deleted.");
        },
      }
    );
  }

  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">
        My playlists
      </h1>

      <PlaylistForm
        key={editingPlaylist?.id ?? "create"}
        playlist={editingPlaylist}
        onSaved={() => {
          setMessage(
            editingPlaylist
              ? "Playlist updated."
              : "Playlist created."
          );

          setEditingId(null);
        }}
        onCancel={() => setEditingId(null)}
      />

      {message && (
        <p role="status" className="mb-4 text-green-600">
          {message}
        </p>
      )}

      {mutation.isError && (
        <StatusMessage
          message={mutation.error.message}
          onRetry={() => {
            if (mutation.variables) {
              mutation.mutate(mutation.variables, {
                onSuccess: () => {
                  setEditingId(null);
                  setMessage("Playlist deleted.");
                },
              });
            }
          }}
        />
      )}

      {playlists.length === 0 ? (
        <StatusMessage message="No playlists yet." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {playlists.map(playlist => (
            <article
              key={playlist.id}
              className="rounded-lg border p-5"
            >
              <Link
                to={`/playlists/${playlist.id}`}
                className="text-xl font-semibold hover:underline"
              >
                {playlist.name}
              </Link>

              <p className="mt-2 text-sm text-slate-500">
                {playlist.description || "No description"}
              </p>

              <p className="mt-3">
                {playlist.trackIds.length} tracks
              </p>

              <div className="mt-4 flex gap-3">
                <button
                  disabled={isSaving}
                  onClick={() => {
                    setMessage("");
                    setEditingId(playlist.id);
                  }}
                  className="rounded border px-3 py-2 text-sm disabled:opacity-40"
                >
                  Edit
                </button>

                <button
                  disabled={isSaving || mutation.isPending}
                  onClick={() => deletePlaylist(playlist.id)}
                  className="rounded border border-red-500 px-3 py-2 text-sm text-red-600 disabled:opacity-40"
                >
                  {mutation.isPending &&
                    mutation.variables?.id === playlist.id
                    ? "Deleting..."
                    : "Delete"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
