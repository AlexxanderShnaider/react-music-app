export interface Track {
  id: number;
  title: string;
  artistId: number;
  artistName: string;
  albumName: string;
  genre: string;
  duration: number;
  releaseDate: string;
  artworkUrl: string;
  trackUrl: string;
}

export interface Artist {
  id: number;
  name: string;
  genre: string;
  artistUrl: string;
}

export interface Album {
  id: number;
  artistId: number;
  title: string;
  artworkUrl: string;
  releaseDate: string;
  trackCount: number;
  albumUrl: string;
}

export interface ArtistDetails {
  artist: Artist;
  albums: Album[];
}
