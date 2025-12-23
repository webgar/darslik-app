import { useState } from "react";
import topics from "../data/topics";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import TopicCard from "../components/TopicCard";
import PdfViewer from "../components/PdfViewer";
import PptViewer from "../components/PptViewer";

export default function Home() {
  const [sidebar, setSidebar] = useState(true);
  const [search, setSearch] = useState("");
  const [pdf, setPdf] = useState(null);
  const [ppt, setPpt] = useState(null);

  const filtered = topics.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Sidebar open={sidebar} />

      <div className="flex-1 flex flex-col">
        <Header
          toggleSidebar={() => setSidebar(!sidebar)}
          search={search}
          setSearch={setSearch}
        />

        <main className="flex-1 p-8 overflow-auto">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              TEXNOLOGIK JARAYONLARNI IDENTIFIKATSIYALASH
            </h1>
            <p className="text-slate-600 mb-8">
              Mavzular ro'yxati quyida keltirilgan. Har bir mavzu uchun PDF va
              PPT formatidagi materiallarni ko'rib chiqishingiz mumkin.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((t) => (
                <TopicCard
                  key={t.title}
                  topic={t}
                  onPreview={setPdf}
                  onPreviewPpt={setPpt}
                />
              ))}
            </div>
          </div>
        </main>
      </div>

      {pdf && <PdfViewer file={pdf} onClose={() => setPdf(null)} />}
      {ppt && <PptViewer file={ppt} onClose={() => setPpt(null)} />}
    </div>
  );
}
