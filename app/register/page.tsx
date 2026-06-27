"use client";
import { useState } from "react";

export default function RegisterPage() {
  const [form, setForm] = useState({ username: "", password: "", confirm: "" });
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setMsg({ type: "err", text: "Las contraseñas no coinciden" });
      return;
    }
    setLoading(true);
    setMsg(null);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: form.username, password: form.password }),
      });
      const data = await res.json();
      if (res.ok) {
        setMsg({ type: "ok", text: data.message });
        setForm({ username: "", password: "", confirm: "" });
      } else {
        setMsg({ type: "err", text: data.error });
      }
    } catch {
      setMsg({ type: "err", text: "Error de conexión con el servidor" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-8 space-y-6">
      <h1 className="text-3xl font-bold text-yellow-500">Crear cuenta</h1>
      <p className="text-yellow-200/50 text-sm">
        Creá tu cuenta para jugar en WoW-Ele. El usuario y contraseña son los mismos que usás para entrar al juego.
      </p>

      <form onSubmit={handleSubmit} className="bg-black/40 border border-yellow-900/30 rounded-lg p-6 space-y-4">
        <div>
          <label className="block text-yellow-400 text-sm font-medium mb-1">Usuario</label>
          <input
            type="text"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            className="w-full bg-black/60 border border-yellow-900/40 rounded px-3 py-2 text-yellow-100 focus:outline-none focus:border-yellow-600"
            placeholder="mínimo 3 caracteres, solo letras y números"
            required
          />
        </div>
        <div>
          <label className="block text-yellow-400 text-sm font-medium mb-1">Contraseña</label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full bg-black/60 border border-yellow-900/40 rounded px-3 py-2 text-yellow-100 focus:outline-none focus:border-yellow-600"
            placeholder="mínimo 4 caracteres"
            required
          />
        </div>
        <div>
          <label className="block text-yellow-400 text-sm font-medium mb-1">Confirmar contraseña</label>
          <input
            type="password"
            value={form.confirm}
            onChange={(e) => setForm({ ...form, confirm: e.target.value })}
            className="w-full bg-black/60 border border-yellow-900/40 rounded px-3 py-2 text-yellow-100 focus:outline-none focus:border-yellow-600"
            placeholder="repetí la contraseña"
            required
          />
        </div>

        {msg && (
          <div className={`text-sm px-3 py-2 rounded ${msg.type === "ok" ? "bg-green-900/30 text-green-400 border border-green-900/40" : "bg-red-900/30 text-red-400 border border-red-900/40"}`}>
            {msg.text}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-yellow-600 hover:bg-yellow-500 disabled:opacity-50 text-black font-bold py-2 rounded transition-colors uppercase tracking-wide"
        >
          {loading ? "Creando..." : "Crear cuenta"}
        </button>
      </form>
    </div>
  );
}
