import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="border-b bg-slate-900 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-5">
        <Link to="/" className="text-xl font-bold">
          Music Explorer
        </Link>

        <nav className="flex flex-wrap gap-5">
          <Link to="/" className="hover:underline">
            Catalog
          </Link>
        
          <Link to="/favorites" className="hover:underline">
            Favorites
          </Link>

          <Link to="/playlists" className="hover:underline">
            Playlists
          </Link>
        </nav>
      </div>
    </header>
  );
}
