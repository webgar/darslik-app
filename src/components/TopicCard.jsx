import { FileText, Presentation, ArrowRight } from "lucide-react";

export default function TopicCard({ topic, onPreview, onPreviewPpt }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col group border border-slate-100 hover:border-blue-200">
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-slate-900 text-lg leading-tight flex-1 group-hover:text-blue-600 transition-colors">
          {topic.title}
        </h3>
      </div>
      <p className="text-xs text-slate-500 mb-6">Mavzuni o'rganish materiali</p>

      <div className="mt-auto flex gap-3">
        <button
          onClick={() => onPreview(topic.pdf)}
          className="flex-1 border-2 border-blue-600 text-blue-600 rounded-lg py-2.5 font-medium hover:bg-blue-50 transition-all duration-200 flex items-center justify-center gap-2 text-sm"
        >
          <FileText size={18} /> PDF
        </button>

        <button
          onClick={() => onPreviewPpt(topic.ppt)}
          className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg py-2.5 text-center font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-200 flex items-center justify-center gap-2 text-sm group/ppt"
        >
          <Presentation size={18} /> PPT
          <ArrowRight
            size={16}
            className="group-hover/ppt:translate-x-1 transition-transform"
          />
        </button>
      </div>
    </div>
  );
}
