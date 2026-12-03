import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Playlist } from "../models/playlist";
import {
  playlistSchema,
  type PlaylistValues,
} from "../schemas/playlistSchema";
import { usePlaylistMutation } from "../hooks/usePlaylistMutation";
import { usePlaylistStore } from "../stores/playlistStore";

interface Props {
  playlist?: Playlist;
  onSaved: () => void;
  onCancel: () => void;
}

export default function PlaylistForm({
  playlist,
  onSaved,
  onCancel,
}: Props) {
  const mutation = usePlaylistMutation();

  const isSaving = usePlaylistStore(state => state.isSaving);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PlaylistValues>({
    resolver: zodResolver(playlistSchema),
    defaultValues: {
      name: playlist?.name ?? "",
      description: playlist?.description ?? "",
    },
  });

  function submit(values: PlaylistValues) {
    mutation.mutate(
      {
        type: "save",
        id: playlist?.id,
        ...values,
      },
      {
        onSuccess: () => {
          reset({ name: "", description: "" });
          onSaved();
        },
      }
    );
  }

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="mb-8 flex max-w-xl flex-col gap-3 rounded-2xl border border-line bg-panel p-6 shadow-sm"
    >
      <h2 className="text-xl font-semibold">
        {playlist ? "Edit playlist" : "Create playlist"}
      </h2>

      <label className="flex flex-col gap-1">
        Name

        <input
          {...register("name")}
          aria-invalid={Boolean(errors.name)}
          className="rounded-lg border p-2"
        />
      </label>

      {errors.name && (
        <p role="alert" className="text-sm text-danger">
          {errors.name.message}
        </p>
      )}

      <label className="flex flex-col gap-1">
        Description

        <textarea
          {...register("description")}
          aria-invalid={Boolean(errors.description)}
          rows={3}
          className="rounded-lg border p-2"
        />
      </label>

      {errors.description && (
        <p role="alert" className="text-sm text-danger">
          {errors.description.message}
        </p>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isSaving || mutation.isPending}
          className="rounded-lg bg-accent px-4 py-2 text-white disabled:opacity-40"
        >
          {mutation.isPending
            ? "Saving..."
            : playlist
              ? "Save changes"
              : "Create"}
        </button>

        {playlist && (
          <button
            type="button"
            disabled={mutation.isPending}
            onClick={onCancel}
            className="rounded-lg border px-4 py-2"
          >
            Cancel
          </button>
        )}
      </div>

      {mutation.isError && (
        <p role="alert" className="text-danger">
          {mutation.error.message}
        </p>
      )}
    </form>
  );
}
