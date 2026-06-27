"use client";
import { useEffect, useState } from "react";

interface Status {
  worldserver: boolean;
  authserver: boolean;
  playersOnline: number;
  totalAccounts: number;
  totalCharacters: number;
}

export default function ServerStatus() {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    fetch("/api/status")
      .then((r) => r.json())
      .then(setStatus)
      .catch(() => setStatus(null));
  }, []);

  const dot = (online: boolean) => (
    <span className={`inline-block w-2 h-2 rounded-full ${online ? "bg-green-400" : "bg-red-500"}`} />
  );

  return (
    <section className="bg-black/40 border border-yellow-900/30 rounded-lg p-6">
      <h2 className="text-yellow-500 font-bold text-xl mb-6">Estado del servidor</h2>
      {!status ? (
        <p className="text-yellow-200/40 text-sm">Verificando...</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="space-y-1">
            <p className="text-yellow-200/40 text-xs uppercase tracking-wide">World</p>
            <p className="flex items-center gap-2 font-semibold text-sm">
              {dot(status.worldserver)}
              {status.worldserver ? <span className="text-green-400">Online</span> : <span className="text-red-400">Offline</span>}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-yellow-200/40 text-xs uppercase tracking-wide">Auth</p>
            <p className="flex items-center gap-2 font-semibold text-sm">
              {dot(status.authserver)}
              {status.authserver ? <span className="text-green-400">Online</span> : <span className="text-red-400">Offline</span>}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-yellow-200/40 text-xs uppercase tracking-wide">Jugadores</p>
            <p className="text-yellow-300 font-bold text-xl">{status.playersOnline}</p>
          </div>
          <div className="space-y-1">
            <p className="text-yellow-200/40 text-xs uppercase tracking-wide">Cuentas</p>
            <p className="text-yellow-300 font-bold text-xl">{status.totalAccounts}</p>
          </div>
          <div className="space-y-1">
            <p className="text-yellow-200/40 text-xs uppercase tracking-wide">Personajes</p>
            <p className="text-yellow-300 font-bold text-xl">{status.totalCharacters}</p>
          </div>
        </div>
      )}
    </section>
  );
}
