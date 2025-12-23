import { Document, Page, pdfjs } from "react-pdf";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Loader,
} from "lucide-react";
import { useState, useEffect } from "react";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.js";

export default function PdfViewer({ file, onClose }) {
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(null);
  const [scale, setScale] = useState(1.2);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && pages) setPage((p) => Math.max(1, p - 1));
      if (e.key === "ArrowRight" && pages)
        setPage((p) => Math.min(pages, p + 1));
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [pages, onClose]);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm">
      <div className="bg-white w-11/12 h-5/6 rounded-2xl flex flex-col shadow-2xl border border-slate-200">
        <div className="flex justify-between p-4 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-blue-50">
          <div className="flex gap-3 items-center">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              aria-label="Предыдущая страница"
              className="p-2 hover:bg-slate-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={20} className="text-slate-700" />
            </button>
            <span className="min-w-16 text-center font-semibold text-slate-900">
              {page}/{pages || "..."}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(pages || p, p + 1))}
              disabled={!pages || page >= pages}
              aria-label="Следующая страница"
              className="p-2 hover:bg-slate-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={20} className="text-slate-700" />
            </button>
          </div>
          <div className="flex gap-2 items-center">
            <button
              onClick={() => setScale((s) => Math.max(0.5, s - 0.2))}
              aria-label="Уменьшить"
              className="p-2 hover:bg-slate-200 rounded-lg transition-colors"
            >
              <ZoomOut size={20} className="text-slate-700" />
            </button>
            <span className="text-xs font-medium text-slate-600 min-w-12 text-center">
              {Math.round(scale * 100)}%
            </span>
            <button
              onClick={() => setScale((s) => Math.min(3, s + 0.2))}
              aria-label="Увеличить"
              className="p-2 hover:bg-slate-200 rounded-lg transition-colors"
            >
              <ZoomIn size={20} className="text-slate-700" />
            </button>
            <div className="w-px h-6 bg-slate-300 mx-2"></div>
            <button
              onClick={onClose}
              aria-label="Закрыть"
              className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-gradient-to-b from-slate-100 to-slate-200 flex justify-center items-center">
          {loading && (
            <div className="flex flex-col items-center gap-3">
              <Loader size={40} className="animate-spin text-blue-600" />
              <p className="text-slate-600 font-medium">Загрузка PDF...</p>
            </div>
          )}
          {error && (
            <div className="text-center bg-white p-8 rounded-lg shadow-lg max-w-md">
              <p className="font-semibold text-red-600 text-lg mb-2">
                Ошибка при загрузке PDF
              </p>
              <p className="text-sm text-slate-600">{error}</p>
            </div>
          )}
          {!error && (
            <Document
              file={file}
              onLoadSuccess={({ numPages }) => {
                setPages(numPages);
                setLoading(false);
              }}
              onLoadError={(error) => {
                setError(error.message || "Не удалось загрузить файл");
                setLoading(false);
              }}
            >
              {!loading && <Page pageNumber={page} scale={scale} />}
            </Document>
          )}
        </div>
      </div>
    </div>
  );
}
