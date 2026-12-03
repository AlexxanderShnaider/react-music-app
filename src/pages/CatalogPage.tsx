import { useSearchParams } from "react-router-dom";
import { useTracks } from "../hooks/useMusic";
import SearchForm from "../components/SearchForm";
import TrackCard from "../components/TrackCard";
import TrackActions from "../components/TrackActions";
import StatusMessage from "../components/StatusMessage";
import type { Track } from "../models/music";

const PAGE_SIZE = 12;

function sortTracks(tracks: Track[], sort: string): Track[] {
  const result = [...tracks];

  switch (sort) {
    case "title":
      return result.sort(
        (a, b) => a.title.localeCompare(b.title)
      );

    case "artist":
      return result.sort(
        (a, b) => a.artistName.localeCompare(b.artistName)
      );

    case "duration":
      return result.sort(
        (a, b) => a.duration - b.duration
      );

    default:
      return result;
  }
}

export default function CatalogPage() {
  const [params, setParams] = useSearchParams();

  const term = params.get("q")?.trim() || "Queen";
  const genre = params.get("genre") || "";
  const sort = params.get("sort") || "relevance";

  const requestedPage = Number(params.get("page") || "1");

  const query = useTracks(term);

  const tracks = query.data ?? [];

  const genres = [
    ...new Set(tracks.map(track => track.genre)),
  ].sort();

  const filteredTracks = tracks.filter(
    track => !genre || track.genre === genre
  );

  const sortedTracks = sortTracks(filteredTracks, sort);

  const pageCount = Math.max(
    1,
    Math.ceil(sortedTracks.length / PAGE_SIZE)
  );

  const page = Number.isSafeInteger(requestedPage)
    ? Math.min(Math.max(requestedPage, 1), pageCount)
    : 1;

  const visibleTracks = sortedTracks.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  function handleSearch(value: string) {
    const next = new URLSearchParams(params);

    next.set("q", value);
    next.delete("genre");
    next.delete("page");

    setParams(next);
  }

  function updateParameter(name: string, value: string) {
    const next = new URLSearchParams(params);

    if (value) {
      next.set(name, value);
    } else {
      next.delete(name);
    }

    if (name !== "page") {
      next.delete("page");
    }

    setParams(next);
  }

  return (
    <section>
      
<div className="mb-8 overflow-hidden rounded-3xl bg-linear-to-br from-indigo-950 via-violet-900 to-fuchsia-800 p-8 text-white sm:p-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-violet-200">
          Music discovery
        </span>

        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Discover your next favorite song.
        </h1>

        <p className="mt-4 max-w-xl leading-relaxed text-violet-100">
          Explore tracks and artists, discover new genres
          and build your own music collection.
        </p>
      </div>

      <SearchForm
        key={term}
        initialValue={term}
        onSearch={handleSearch}
      />

      <div className="mb-6 flex flex-wrap gap-4">
        <label className="flex flex-col gap-1">
          Genre

          <select
            value={genre}
            onChange={event =>
              updateParameter("genre", event.target.value)
            }
            className="rounded-lg border border-line p-2"
          >
            <option value="">All genres</option>

            {genre && !genres.includes(genre) && (
              <option value={genre}>{genre}</option>
            )}

            {genres.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          Sort by

          <select
            value={sort}
            onChange={event =>
              updateParameter("sort", event.target.value)
            }
            className="rounded-lg border border-line p-2"
          >
            <option value="relevance">Relevance</option>
            <option value="title">Track name</option>
            <option value="artist">Artist</option>
            <option value="duration">Duration</option>
          </select>
        </label>
      </div>

      {query.isPending && (
        <StatusMessage message="Loading tracks..." />
      )}

      {query.isError && (
        <StatusMessage
          message={query.error.message}
          onRetry={() => query.refetch()}
        />
      )}

      {query.isFetching && !query.isPending && (
        <p className="mb-4 text-muted">
          Updating tracks...
        </p>
      )}

      {query.data && (
        <>
          <p className="mb-4 text-muted">
            Found {sortedTracks.length} tracks
          </p>

          {visibleTracks.length === 0 ? (
            <StatusMessage message="No tracks found." />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleTracks.map(track => (
                <TrackCard
                  key={track.id}
                  track={track}
                >
                  <TrackActions trackId={track.id} />
                </TrackCard>
              ))}
            </div>
          )}

          {pageCount > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                disabled={page === 1}
                onClick={() =>
                  updateParameter("page", String(page - 1))
                }
                className="rounded-lg border px-4 py-2 disabled:opacity-40"
              >
                Previous
              </button>

              <span>
                Page {page} of {pageCount}
              </span>

              <button
                disabled={page === pageCount}
                onClick={() =>
                  updateParameter("page", String(page + 1))
                }
                className="rounded-lg border px-4 py-2 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
