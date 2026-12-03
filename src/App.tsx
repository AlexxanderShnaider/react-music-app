import {
  HashRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import Header from "./components/Header";
import CatalogPage from "./pages/CatalogPage";
import TrackPage from "./pages/TrackPage";
import ArtistPage from "./pages/ArtistPage";
import FavoritesPage from "./pages/FavoritesPage";
import PlaylistsPage from "./pages/PlaylistsPage";
import PlaylistPage from "./pages/PlaylistPage";

export default function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-white text-slate-900">
        <Header />

        <main className="mx-auto max-w-6xl p-6">
          <Routes>
            <Route path="/" element={<CatalogPage />} />

            <Route
              path="/tracks/:id"
              element={<TrackPage />}
            />

            <Route
              path="/artists/:id"
              element={<ArtistPage />}
            />

            <Route
              path="/favorites"
              element={<FavoritesPage />}
            />

            <Route
              path="/playlists"
              element={<PlaylistsPage />}
            />

            <Route
              path="/playlists/:id"
              element={<PlaylistPage />}
            />

            <Route
              path="*"
              element={
                <section>
                  <h1 className="mb-4 text-3xl font-bold">
                    Page not found
                  </h1>

                  <Link to="/" className="underline">
                    Return to catalog
                  </Link>
                </section>
              }
            />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}
