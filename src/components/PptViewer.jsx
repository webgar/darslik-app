import { X, Download } from "lucide-react";

export default function PptViewer({ file, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm">
      <div className="bg-white w-11/12 max-w-2xl rounded-2xl flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-blue-50">
          <h2 className="font-semibold text-slate-900 text-lg">Презентация</h2>
          <button
            onClick={onClose}
            aria-label="Закрыть"
            className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-col items-center justify-center p-12 gap-6 bg-gradient-to-b from-slate-50 to-slate-100">
          <div className="text-center">
            <p className="text-slate-600 mb-4">
              Для полноценного просмотра презентации рекомендуется скачать файл
            </p>
            <p className="text-sm text-slate-500 mb-6">
              Вы можете открыть его с помощью PowerPoint, Google Slides или
              любого другого просмотра
            </p>
          </div>

          <a
            href={file}
            download
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-200"
          >
            <Download size={20} />
            Скачать презентацию
          </a>

          <div className="text-xs text-slate-500 mt-4">
            Или откройте{" "}
            <a
              href={file}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              напрямую в браузере
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
