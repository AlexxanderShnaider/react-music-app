import { Link, useParams } from "react-router-dom";
import { useTrack } from "../hooks/useMusic";
import StatusMessage from "../components/StatusMessage";
import TrackActions from "../components/TrackActions";
import { formatDate, formatDuration } from "../utils/format";

export default function TrackPage() {
  const { id } = useParams();
  const trackId = Number(id);

  const query = useTrack(trackId);

  if (!Number.isInteger(trackId) || trackId <= 0) {
    return <StatusMessage message="Invalid track ID." />;
  }

  if (query.isPending) {
    return <StatusMessage message="Loading track..." />;
  }

  if (query.isError) {
    return (
      <StatusMessage
        message={query.error.message}
        onRetry={() => query.refetch()}
      />
    );
  }

  const track = query.data;

  return (
    <section>
      <Link to="/" className="mb-6 inline-block underline">
        Back to catalog
      </Link>

      <h1 className="mb-2 text-3xl font-bold">
        {track.title}
      </h1>

      <Link
        to={`/artists/${track.artistId}`}
        className="text-xl text-slate-600 underline"
      >
        {track.artistName}
      </Link>

      <dl className="my-6 grid max-w-xl grid-cols-2 gap-4 rounded-lg border p-5">
        <dt>Album</dt>
        <dd>{track.albumName}</dd>

        <dt>Genre</dt>
        <dd>{track.genre}</dd>

        <dt>Duration</dt>
        <dd>{formatDuration(track.duration)}</dd>

        <dt>Release date</dt>
        <dd>{formatDate(track.releaseDate)}</dd>
      </dl>


      <div className="mb-6 max-w-sm">
        <TrackActions trackId={track.id} />
      </div>

      {track.trackUrl && (
        <a
          href={track.trackUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-block rounded bg-slate-900 px-5 py-3 text-white"
        >
          View on iTunes
        </a>
      )}
    </section>
  );
}
