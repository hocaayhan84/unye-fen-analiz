import React, { useState } from "react";
import App from "./App"; // analiz bileşeni

export default function Root() {
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [selectedSection, setSelectedSection] = useState(null);
  const gradeSections = {
    "9. Sınıf": ["9/A", "9/B", "9/C", "9/D", "9/E"],
    "10. Sınıf": ["10/A", "10/B", "10/C", "10/D", "10/E"],
    "11. Sınıf": ["11/A", "11/B", "11/C", "11/D", "11/E"],
    "12. Sınıf": ["12/A", "12/B", "12/C", "12/D", "12/E"],
  };

  if (selectedGrade && selectedSection) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 text-slate-100">
        <header className="sticky top-0 z-10 backdrop-blur border-b border-white/10 bg-slate-900/70 py-4">
          <h1 className="text-center text-2xl font-extrabold tracking-wide mb-2">
            ÜNYE FEN LİSESİ SÜREÇ İZLEME UYGULAMASI – {selectedGrade}
          </h1>
          <div className="flex justify-center flex-wrap gap-3 mt-2">
            {['Öğrenciler','Sınıflar','Okul Geneli',...gradeSections[selectedGrade]].map((label) => (
              <button key={label} onClick={() => setSelectedSection(label)}
                className={`px-5 py-2 rounded-xl text-sm font-semibold shadow-md transition-colors duration-200 ${
                  selectedSection === label ? 'bg-emerald-500 text-slate-900' : 'bg-white/10 hover:bg-white/20'
                }`}>
                {label}
              </button>
            ))}
          </div>
        </header>
        <App grade={selectedGrade} section={selectedSection} />
      </div>
    );
  }

  if (selectedGrade) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 text-slate-100">
        <header className="sticky top-0 z-10 backdrop-blur border-b border-white/10 bg-slate-900/70 py-4">
          <h1 className="text-center text-2xl font-extrabold tracking-wide">
            ÜNYE FEN LİSESİ SÜREÇ İZLEME UYGULAMASI – {selectedGrade}
          </h1>
        </header>
        <main className="flex flex-col items-center justify-center mt-10">
          <h2 className="text-xl font-semibold mb-6">Bir alt kategori seçin</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {['Öğrenciler','Sınıflar','Okul Geneli',...gradeSections[selectedGrade]].map((label) => (
              <button key={label} onClick={() => setSelectedSection(label)}
                className="px-8 py-4 rounded-2xl bg-indigo-500 hover:bg-indigo-400 font-semibold text-lg shadow-lg">
                {label}
              </button>
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-slate-900 to-slate-950 text-slate-100">
      <h1 className="text-3xl font-bold mb-8">Deneme Sınavı Analiz Sistemi</h1>
      <div className="grid grid-cols-2 gap-6">
        {Object.keys(gradeSections).map((g) => (
          <button key={g} onClick={() => setSelectedGrade(g)}
            className="px-10 py-6 rounded-2xl bg-indigo-500 hover:bg-indigo-400 font-semibold text-xl shadow-lg">
            {g}
          </button>
        ))}
      </div>
    </div>
  );
}
