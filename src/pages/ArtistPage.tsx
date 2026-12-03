import { Link, useParams } from "react-router-dom";
import { useArtistDetails } from "../hooks/useMusic";
import StatusMessage from "../components/StatusMessage";
import { formatDate } from "../utils/format";

export default function ArtistPage() {
  const { id } = useParams();
  const artistId = Number(id);

  const query = useArtistDetails(artistId);

  if (!Number.isInteger(artistId) || artistId <= 0) {
    return <StatusMessage message="Invalid artist ID." />;
  }

  if (query.isPending) {
    return <StatusMessage message="Loading artist..." />;
  }

  if (query.isError) {
    return (
      <StatusMessage
        message={query.error.message}
        onRetry={() => query.refetch()}
      />
    );
  }

  const { artist, albums } = query.data;

  return (
    <section>
      <Link to="/" className="mb-6 inline-block underline">
        Back to catalog
      </Link>

      <h1 className="mb-2 text-3xl font-bold">
        {artist.name}
      </h1>

      <p className="text-slate-500">
        {artist.genre}
      </p>

      {artist.artistUrl && (
        <a
          href={artist.artistUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-block underline"
        >
          View artist on iTunes
        </a>
      )}

      <h2 className="mb-4 mt-8 text-2xl font-semibold">
        Albums ({albums.length})
      </h2>

      {albums.length === 0 ? (
        <StatusMessage message="No albums found." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {albums.map(album => (
            <article
              key={album.id}
              className="rounded-lg border p-4"
            >
              <h3 className="font-semibold">
                {album.title}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {formatDate(album.releaseDate)}
              </p>

              <p className="text-sm">
                {album.trackCount} tracks
              </p>

              {album.albumUrl && (
                <a
                  href={album.albumUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-sm underline"
                >
                  View album
                </a>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
