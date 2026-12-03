import type { Track, Artist, Album, ArtistDetails } from "../models/music";

const API = "https://itunes.apple.com";

interface ITunesItem {
  wrapperType?: string;
  kind?: string;
  trackId?: number;
  trackName?: string;
  artistId?: number;
  artistName?: string;
  collectionId?: number;
  collectionName?: string;
  primaryGenreName?: string;
  trackTimeMillis?: number;
  releaseDate?: string;
  artworkUrl100?: string;
  trackViewUrl?: string;
  artistLinkUrl?: string;
  artistViewUrl?: string;
  collectionViewUrl?: string;
  trackCount?: number;
}

interface ITunesResponse {
  resultCount: number;
  results: ITunesItem[];
}

async function request(
  endpoint: string,
  params: Record<string, string>,
  signal?: AbortSignal,
): Promise<ITunesItem[]> {
  const query = new URLSearchParams({
    country: "US",
    ...params,
  });

  const response = await fetch(`${API}/${endpoint}?${query}`, { signal });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  const data: ITunesResponse = await response.json();

  return data.results;
}

function toTrack(item: ITunesItem): Track {
  return {
    id: item.trackId!,
    title: item.trackName ?? "Unknown track",
    artistId: item.artistId!,
    artistName: item.artistName ?? "Unknown artist",
    albumName: item.collectionName ?? "Unknown album",
    genre: item.primaryGenreName ?? "Unknown genre",
    duration: item.trackTimeMillis ?? 0,
    releaseDate: item.releaseDate ?? "",
    artworkUrl: item.artworkUrl100 ?? "",
    trackUrl: item.trackViewUrl ?? "",
  };
}

function toArtist(item: ITunesItem): Artist {
  return {
    id: item.artistId!,
    name: item.artistName ?? "Unknown artist",
    genre: item.primaryGenreName ?? "Unknown genre",
    artistUrl: item.artistLinkUrl ?? item.artistViewUrl ?? "",
  };
}

function toAlbum(item: ITunesItem): Album {
  return {
    id: item.collectionId!,
    artistId: item.artistId!,
    title: item.collectionName ?? "Unknown album",
    artworkUrl: item.artworkUrl100 ?? "",
    releaseDate: item.releaseDate ?? "",
    trackCount: item.trackCount ?? 0,
    albumUrl: item.collectionViewUrl ?? "",
  };
}

function isTrack(item: ITunesItem): boolean {
  return (
    item.wrapperType === "track" &&
    item.kind === "song" &&
    typeof item.trackId === "number" &&
    typeof item.artistId === "number"
  );
}

export const musicRepository = {
  async searchTracks(term: string, signal?: AbortSignal): Promise<Track[]> {
    const results = await request(
      "search",
      {
        term,
        media: "music",
        entity: "song",
        limit: "100",
      },
      signal,
    );

    return results.filter(isTrack).map(toTrack);
  },


  async getTracksByIds(
    ids: number[],
    signal?: AbortSignal
  ): Promise<Track[]> {
    const tracks: Track[] = [];
    const uniqueIds = [...new Set(ids)];

    for (let index = 0; index < uniqueIds.length; index += 50) {
      const batch = uniqueIds.slice(index, index + 50);

      const results = await request("lookup", {
        id: batch.join(","),
      }, signal);

      tracks.push(...results.filter(isTrack).map(toTrack));
    }

    return tracks;
  },

  async getTrack(id: number, signal?: AbortSignal): Promise<Track> {
    const results = await request(
      "lookup",
      {
        id: String(id),
        entity: "song",
      },
      signal,
    );

    const track = results.find((item) => isTrack(item) && item.trackId === id);

    if (!track) {
      throw new Error("Track not found");
    }

    return toTrack(track);
  },

  async getArtistDetails(
    id: number,
    signal?: AbortSignal,
  ): Promise<ArtistDetails> {
    const results = await request(
      "lookup",
      {
        id: String(id),
        entity: "album",
        limit: "50",
      },
      signal,
    );

    const artist = results.find(
      (item) => item.wrapperType === "artist" && item.artistId === id,
    );

    if (!artist) {
      throw new Error("Artist not found");
    }

    const albums = results
      .filter(
        (item) =>
          item.wrapperType === "collection" &&
          typeof item.collectionId === "number" &&
          item.artistId === id,
      )
      .map(toAlbum);

    return {
      artist: toArtist(artist),
      albums,
    };
  },
};
