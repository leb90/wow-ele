"use client";
import { useEffect, useState } from "react";

interface Char {
  name: string;
  className: string;
  raceName: string;
  level: number;
  totalKills?: number;
  online?: number;
}

const CLASS_COLORS: Record<string, string> = {
  "Guerrero": "text-amber-500",
  "Paladín": "text-pink-400",
  "Cazador": "text-green-400",
  "Pícaro": "text-yellow-300",
  "Sacerdote": "text-white",
  "Caballero de la Muerte": "text-red-400",
  "Chamán": "text-blue-400",
  "Mago": "text-sky-300",
  "Brujo": "text-purple-400",
  "Druida": "text-orange-400",
};

type Tab = "level" | "honor" | "online";

export default function RankingPage() {
  const [tab, setTab] = useState<Tab>("level");
  const [chars, setChars] = useState<Char[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/ranking?type=${tab}`)
      .then((r) => r.json())
      .then((data) => { setChars(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [tab]);

  const tabs: { key: Tab; label: string }[] = [
    { key: "level", label: "Por nivel" },
    { key: "honor", label: "Por kills" },
    { key: "online", label: "Online ahora" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <h1 className="text-3xl font-bold text-yellow-500">Ranking de personajes</h1>

      <div className="flex gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
              tab === t.key
                ? "bg-yellow-600 text-black"
                : "border border-yellow-900/40 text-yellow-400 hover:border-yellow-600"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-black/40 border border-yellow-900/30 rounded-lg overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-yellow-200/40">Cargando...</div>
        ) : chars.length === 0 ? (
          <div className="p-8 text-center text-yellow-200/40">No hay personajes todavía</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-yellow-900/30 text-yellow-500/60 text-xs uppercase tracking-wide">
                <th className="text-left px-4 py-3">#</th>
                <th className="text-left px-4 py-3">Personaje</th>
                <th className="text-left px-4 py-3">Clase</th>
                <th className="text-left px-4 py-3">Raza</th>
                <th className="text-right px-4 py-3">Nivel</th>
                {tab === "honor" && <th className="text-right px-4 py-3">Kills</th>}
                {tab === "online" && <th className="text-right px-4 py-3">Estado</th>}
              </tr>
            </thead>
            <tbody>
              {chars.map((c, i) => (
                <tr key={c.name} className="border-b border-yellow-900/10 hover:bg-yellow-900/5 transition-colors">
                  <td className="px-4 py-3 text-yellow-700">{i + 1}</td>
                  <td className="px-4 py-3 font-semibold text-yellow-100">{c.name}</td>
                  <td className={`px-4 py-3 ${CLASS_COLORS[c.className] || "text-yellow-200"}`}>{c.className}</td>
                  <td className="px-4 py-3 text-yellow-200/60">{c.raceName}</td>
                  <td className="px-4 py-3 text-right text-yellow-300 font-bold">{c.level}</td>
                  {tab === "honor" && <td className="px-4 py-3 text-right text-red-400">{c.totalKills?.toLocaleString()}</td>}
                  {tab === "online" && (
                    <td className="px-4 py-3 text-right">
                      <span className="inline-block w-2 h-2 rounded-full bg-green-400" />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
