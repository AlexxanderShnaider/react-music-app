import { Link } from "react-router-dom";
import { useFavoritesStore } from "../stores/favoritesStore";
import SavedTrackList from "../components/SavedTrackList";

export default function FavoritesPage() {
  const favoriteIds = useFavoritesStore(state => state.favoriteIds);

  const toggleFavorite = useFavoritesStore(
    state => state.toggleFavorite
  );

  return (
    <section>
      <h1 className="mb-2 text-3xl font-bold">
        Favorites
      </h1>

      <p className="mb-6 text-slate-500">
        {favoriteIds.length} saved tracks
      </p>

      <Link to="/" className="mb-6 inline-block underline">
        Discover more music
      </Link>

      <SavedTrackList
        ids={favoriteIds}
        emptyMessage="You have not added any favorites yet."
        renderActions={id => (
          <button
            type="button"
            onClick={() => toggleFavorite(id)}
            className="rounded border px-3 py-2 text-sm"
          >
            Remove from favorites
          </button>
        )}
      />
    </section>
  );
}
