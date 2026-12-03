import { useState } from "react";
import type { FormEvent } from "react";
import { useTracks } from "./hooks/useMusic";

export default function App() {
  const [input, setInput] = useState("Queen");
  const [search, setSearch] = useState("Queen");

  const { data, isPending, isError, error, isFetching, refetch } =
    useTracks(search);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (input.trim()) {
      setSearch(input.trim());
    }
  }

  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="mb-6 text-3xl font-bold">Music Explorer</h1>

      <form onSubmit={handleSearch} className="mb-6 flex gap-3">
        <input
          className="flex-1 rounded border p-3"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Search music"
          required
        />

        <button className="rounded bg-slate-900 px-5 text-white" type="submit">
          Search
        </button>
      </form>

      {isPending && <p>Loading tracks...</p>}

      {isError && (
        <div>
          <p className="text-red-600">{error.message}</p>
          <button
            className="mt-3 rounded border px-4 py-2"
            onClick={() => refetch()}
          >
            Try again
          </button>
        </div>
      )}

      {isFetching && !isPending && <p>Updating tracks...</p>}

      {data && (
        <div>
          <p className="mb-4 text-slate-500">Found {data.length} tracks</p>

          {data.length === 0 && <p>No tracks found.</p>}

          {data.map((track) => (
            <article key={track.id} className="border-b py-4">
              <h2 className="font-semibold">{track.title}</h2>

              <p>{track.artistName}</p>

              <p className="text-sm text-slate-500">
                {track.albumName} | {track.genre}
              </p>

              {track.trackUrl && (
                <a
                  className="text-sm underline"
                  href={track.trackUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  View on iTunes
                </a>
              )}
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
