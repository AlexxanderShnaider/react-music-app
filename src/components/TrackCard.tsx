import { Link } from "react-router-dom";
import { Music } from "lucide-react";
import type { ReactNode } from "react";
import type { Track } from "../models/music";
import { formatDuration } from "../utils/format";

interface Props {
  track: Track;
  children?: ReactNode;
}

const colors = [
  "from-violet-700 to-indigo-950",
  "from-sky-700 to-blue-950",
  "from-emerald-700 to-teal-950",
  "from-rose-700 to-fuchsia-950",
  "from-amber-700 to-orange-950",
  "from-slate-600 to-slate-950",
];

export default function TrackCard({
  track,
  children,
}: Props) {
  const color = colors[Math.abs(track.id) % colors.length];

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-panel shadow-sm transition-shadow hover:shadow-md">
      <Link
        to={`/tracks/${track.id}`}
        aria-label={`View ${track.title}`}
        className={`relative flex h-36 items-center justify-center bg-linear-to-br ${color} text-white`}
      >
        <Music
          size={52}
          strokeWidth={1.3}
          aria-hidden="true"
        />

        <span className="absolute bottom-3 right-3 rounded-md bg-black/30 px-2 py-1 text-xs">
          {formatDuration(track.duration)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link
          to={`/tracks/${track.id}`}
          className="text-lg font-bold leading-tight wrap-break-word hover:text-accent-ink"
        >
          {track.title}
        </Link>

        <Link
          to={`/artists/${track.artistId}`}
          className="mt-2 text-sm text-muted hover:text-accent-ink"
        >
          {track.artistName}
        </Link>

        <p className="mt-2 text-sm text-muted">
          {track.albumName}
        </p>

        <div className="mt-4">
          <span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-ink">
            {track.genre}
          </span>
        </div>

        {children && (
          <div className="mt-auto pt-5">
            {children}
          </div>
        )}
      </div>
    </article>
  );
}
