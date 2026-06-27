"use client";
import { useEffect, useState } from "react";

interface Status {
  worldserver: boolean;
  authserver: boolean;
  playersOnline: number;
  totalAccounts: number;
  totalCharacters: number;
}

export default function StatusPage() {
  const [status, setStatus] = useState<Status | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  function fetchStatus() {
    fetch("/api/status")
      .then((r) => r.json())
      .then((d) => { setStatus(d); setLastUpdate(new Date()); })
      .catch(() => {});
  }

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const Indicator = ({ online, label }: { online: boolean; label: string }) => (
    <div className="bg-black/40 border border-yellow-900/30 rounded-lg p-6 flex items-center gap-4">
      <div className={`w-4 h-4 rounded-full ${online ? "bg-green-400 shadow-[0_0_8px_#4ade80]" : "bg-red-500"}`} />
      <div>
        <p className="text-yellow-200/50 text-xs uppercase tracking-wide">{label}</p>
        <p className={`font-bold ${online ? "text-green-400" : "text-red-400"}`}>
          {online ? "Online" : "Offline"}
        </p>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-yellow-500">Estado del servidor</h1>
        <button
          onClick={fetchStatus}
          className="border border-yellow-900/40 hover:border-yellow-600 text-yellow-400 text-sm px-4 py-2 rounded transition-colors"
        >
          Actualizar
        </button>
      </div>

      {lastUpdate && (
        <p className="text-yellow-200/30 text-xs">
          Última actualización: {lastUpdate.toLocaleTimeString("es-AR")} · Se actualiza cada 30 segundos
        </p>
      )}

      {!status ? (
        <p className="text-yellow-200/40">Verificando...</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Indicator online={status.worldserver} label="World Server (puerto 8085)" />
            <Indicator online={status.authserver} label="Auth Server (puerto 3724)" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: "Jugadores online", value: status.playersOnline, color: "text-green-400" },
              { label: "Total cuentas", value: status.totalAccounts, color: "text-yellow-400" },
              { label: "Total personajes", value: status.totalCharacters, color: "text-blue-400" },
            ].map((item) => (
              <div key={item.label} className="bg-black/40 border border-yellow-900/30 rounded-lg p-6 text-center">
                <p className={`text-4xl font-bold ${item.color}`}>{item.value}</p>
                <p className="text-yellow-200/40 text-sm mt-1">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="bg-black/40 border border-yellow-900/30 rounded-lg p-6 space-y-3">
            <h2 className="text-yellow-500 font-bold">Información de conexión</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm font-mono">
              {[
                { label: "Realmlist", value: "set realmlist 187.127.37.113" },
                { label: "Host", value: "187.127.37.113" },
                { label: "Puerto Auth", value: "3724" },
                { label: "Puerto World", value: "8085" },
                { label: "Versión", value: "WotLK 3.3.5a (build 12340)" },
                { label: "Expansión", value: "Wrath of the Lich King" },
              ].map((item) => (
                <div key={item.label} className="flex gap-3">
                  <span className="text-yellow-200/40 min-w-28">{item.label}:</span>
                  <span className="text-yellow-300">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
