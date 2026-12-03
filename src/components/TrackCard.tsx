import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import type { Track } from "../models/music";
import { formatDuration } from "../utils/format";

interface Props {
  track: Track;
  children?: ReactNode;
}

export default function TrackCard({
  track,
  children,
}: Props) {
  return (
    <article className="rounded-lg border border-slate-300 p-4">
      <Link
        to={`/tracks/${track.id}`}
        className="text-lg font-semibold hover:underline"
      >
        {track.title}
      </Link>

      <p>
        <Link
          to={`/artists/${track.artistId}`}
          className="text-slate-600 hover:underline"
        >
          {track.artistName}
        </Link>
      </p>

      <p className="mt-2 text-sm text-slate-500">
        {track.albumName}
      </p>

      <div className="mt-3 flex justify-between text-sm">
        <span>{track.genre}</span>
        <span>{formatDuration(track.duration)}</span>
      </div>

      {children && (
        <div className="mt-4">
          {children}
        </div>
      )}
    </article>
  );
}
