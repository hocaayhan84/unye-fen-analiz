import React from "react";
export default function App({ grade, section }) {
  return (
    <div className="text-center text-white mt-10">
      <h1 className="text-2xl font-bold">Deneme Analiz Sayfası</h1>
      <p className="mt-2 text-slate-300">Bu sayfada {grade} - {section} analiz grafikleri yer alacak.</p>
    </div>
  );
}
