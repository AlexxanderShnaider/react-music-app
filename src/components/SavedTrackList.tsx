import type { ReactNode } from "react";
import { useSavedTracks } from "../hooks/useMusic";
import StatusMessage from "./StatusMessage";
import TrackCard from "./TrackCard";

interface Props {
  ids: number[];
  emptyMessage: string;
  renderActions: (id: number) => ReactNode;
}

export default function SavedTrackList({
  ids,
  emptyMessage,
  renderActions,
}: Props) {
  const query = useSavedTracks(ids);

  if (ids.length === 0) {
    return <StatusMessage message={emptyMessage} />;
  }

  if (query.isPending) {
    return <StatusMessage message="Loading saved tracks..." />;
  }

  if (query.isError) {
    return (
      <StatusMessage
        message={query.error.message}
        onRetry={() => query.refetch()}
      />
    );
  }

  return (
    <>
      {query.isFetching && (
        <p className="mb-4 text-sm text-slate-500">
          Updating tracks...
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ids.map(id => {
          const track = query.data.find(item => item.id === id);

          if (!track) {
            return (
              <article key={id} className="rounded-lg border p-4">
                <p>Track {id} is no longer available.</p>

                <div className="mt-4">
                  {renderActions(id)}
                </div>
              </article>
            );
          }

          return (
            <TrackCard key={id} track={track}>
              {renderActions(id)}
            </TrackCard>
          );
        })}
      </div>
    </>
  );
}
