import { lazy, Suspense, useEffect } from "react";
import {
  HashRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import Header from "./components/Header";
import StatusMessage from "./components/StatusMessage";
import { useThemeStore } from "./stores/themeStore";

const CatalogPage = lazy(() => import("./pages/CatalogPage"));
const TrackPage = lazy(() => import("./pages/TrackPage"));
const ArtistPage = lazy(() => import("./pages/ArtistPage"));
const FavoritesPage = lazy(() => import("./pages/FavoritesPage"));
const PlaylistsPage = lazy(() => import("./pages/PlaylistsPage"));
const PlaylistPage = lazy(() => import("./pages/PlaylistPage"));

export default function App() {
  const theme = useThemeStore(state => state.theme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <HashRouter>
      <div className="flex min-h-screen flex-col bg-canvas text-ink">
        <Header />

        <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 sm:px-8">
          <Suspense
            fallback={
              <StatusMessage message="Loading page..." />
            }
          >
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

                    <Link
                      to="/"
                      className="text-accent-ink underline"
                    >
                      Return to catalog
                    </Link>
                  </section>
                }
              />
            </Routes>
          </Suspense>
        </main>

        <footer className="border-t border-line bg-panel">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-sm text-muted">
            <span>Music Explorer</span>

            <span>Music data provided by iTunes Search API</span>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
}
