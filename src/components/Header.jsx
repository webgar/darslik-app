import { Menu, Search, BookOpen } from "lucide-react";

export default function Header({ toggleSidebar, search, setSearch }) {
  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center shadow-sm sticky top-0 z-40">
      <button
        onClick={toggleSidebar}
        className="p-2 hover:bg-slate-100 rounded-lg transition-colors duration-200 text-slate-700"
        aria-label="Меню"
      >
        <Menu size={24} />
      </button>

      <div className="relative w-72">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          size={20}
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Қидириш..."
          className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-slate-50"
        />
      </div>
    </header>
  );
}
