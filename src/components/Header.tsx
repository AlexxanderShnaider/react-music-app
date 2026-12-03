import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="border-b bg-slate-900 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-5">
        <Link to="/" className="text-xl font-bold">
          Music Explorer
        </Link>

        <nav>
          <Link to="/" className="hover:underline">
            Catalog
          </Link>
        </nav>
      </div>
    </header>
  );
}
