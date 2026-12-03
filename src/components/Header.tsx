import { Link, NavLink } from "react-router-dom";
import {
  Music,
  Compass,
  Heart,
  ListMusic,
  Sun,
  Moon,
} from "lucide-react";

import { useThemeStore } from "../stores/themeStore";
import { useFavoritesStore } from "../stores/favoritesStore";

const navigation = [
  { to: "/", label: "Discover", icon: Compass },
  { to: "/favorites", label: "Favorites", icon: Heart },
  { to: "/playlists", label: "Playlists", icon: ListMusic },
];

export default function Header() {
  const theme = useThemeStore(state => state.theme);
  const toggleTheme = useThemeStore(state => state.toggleTheme);

  const favoritesCount = useFavoritesStore(
    state => state.favoriteIds.length
  );

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-panel">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-white">
            <Music size={22} />
          </span>

          <span>
            <span className="block text-lg font-bold tracking-tight">
              Music Explorer
            </span>

            <span className="block text-xs text-muted">
              Your personal music library
            </span>
          </span>
        </Link>

        <nav className="order-3 flex w-full flex-wrap gap-2 sm:order-none sm:w-auto">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive
                    ? "bg-accent-soft text-accent-ink"
                    : "text-muted hover:bg-accent-soft hover:text-accent-ink"
                }`
              }
            >
              <Icon size={18} />
              {label}

              {to === "/favorites" && favoritesCount > 0 && (
                <span className="rounded-full bg-accent px-2 py-0.5 text-xs text-white">
                  {favoritesCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            theme === "light"
              ? "Switch to dark theme"
              : "Switch to light theme"
          }
          className="flex size-10 items-center justify-center rounded-xl border border-line hover:bg-accent-soft"
        >
          {theme === "light"
            ? <Moon size={20} />
            : <Sun size={20} />}
        </button>
      </div>
    </header>
  );
}
