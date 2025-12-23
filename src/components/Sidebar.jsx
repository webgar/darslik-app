import { BookOpen } from "lucide-react";

export default function Sidebar({ open }) {
  return (
    <aside
      className={`${
        open ? "w-64" : "w-20"
      } bg-gradient-to-b from-white to-slate-50 border-r border-slate-200 transition-all duration-300 shadow-sm flex flex-col`}
    >
      <div className="flex items-center gap-3 px-4 py-6 border-b border-slate-200">
        <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg">
          <BookOpen className="text-white" size={24} />
        </div>
        {open && (
          <span className="font-bold text-lg text-slate-900">Darslik</span>
        )}
      </div>
      {open && (
        <div className="flex-1 p-4">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-4">
            Kurslar
          </p>
        </div>
      )}
    </aside>
  );
}
