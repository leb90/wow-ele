import Link from "next/link";
import ServerStatus from "@/components/ServerStatus";

export default function Home() {
  return (
    <div className="space-y-14">
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative rounded-2xl overflow-hidden text-center py-24 px-6 space-y-7">
        {/* layered atmospheric background */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: `
              linear-gradient(to bottom, transparent 50%, #03020e 100%),
              radial-gradient(ellipse 80% 90% at 50% 60%, rgba(80, 20, 160, 0.35) 0%, transparent 70%),
              radial-gradient(ellipse 60% 50% at 80% 20%, rgba(10, 50, 200, 0.20) 0%, transparent 55%),
              radial-gradient(ellipse 60% 50% at 20% 30%, rgba(160, 100, 0, 0.15) 0%, transparent 55%),
              linear-gradient(160deg, #07051a 0%, #0e0726 40%, #05021a 100%)
            `,
          }}
        />
        {/* decorative rune line top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-yellow-600/60 to-transparent" />

        <div className="space-y-2">
          <p className="text-yellow-600/70 text-xs uppercase tracking-[0.3em]">Servidor Privado · WotLK 3.3.5a</p>
          <h1
            className="text-6xl md:text-7xl font-black text-yellow-400 tracking-wide"
            style={{ textShadow: "0 0 30px rgba(201,162,39,0.6), 0 0 60px rgba(201,162,39,0.25)" }}
          >
            WoW‑Ele
          </h1>
          <p className="text-yellow-200/50 text-lg max-w-lg mx-auto leading-relaxed">
            Playerbots · Raids con amigos · Servidor dedicado en Brasil
          </p>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-4 justify-center pt-2">
          <a
            href="https://gofile.io/d/j6ddPB"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-download"
          >
            ⬇ Descargar WoW 3.3.5a
          </a>
          <Link
            href="/register"
            className="border-2 border-yellow-600/70 hover:border-yellow-400 text-yellow-400 hover:text-yellow-200 font-bold px-8 py-3 rounded uppercase tracking-wide transition-colors"
          >
            Crear cuenta
          </Link>
          <Link
            href="/ranking"
            className="border border-yellow-900/50 hover:border-yellow-700 text-yellow-600 hover:text-yellow-400 font-bold px-8 py-3 rounded uppercase tracking-wide transition-colors"
          >
            Ver ranking
          </Link>
        </div>

        <div className="font-mono text-yellow-800 text-sm pt-1">
          realmlist:{" "}
          <span className="text-yellow-500 select-all">187.127.37.113</span>
        </div>

        {/* decorative rune line bottom */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-yellow-600/40 to-transparent" />
      </section>

      <ServerStatus />

      {/* ── FEATURES ─────────────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: "⚔️",
            title: "Raids con bots",
            desc: "Completá raids de 10/25 jugadores con bots IA. No necesitás 25 personas reales.",
          },
          {
            icon: "🌍",
            title: "Servidor en Brasil",
            desc: "Datacenter en São Paulo con baja latencia para Argentina y toda Latinoamérica.",
          },
          {
            icon: "🏆",
            title: "Ranking en vivo",
            desc: "Seguí el progreso de todos los personajes en tablas de nivel, honor y logros.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="bg-black/30 border border-yellow-900/25 rounded-xl p-6 space-y-3 hover:border-yellow-800/50 transition-colors"
          >
            <div className="text-3xl">{item.icon}</div>
            <h3 className="text-yellow-400 font-bold text-lg">{item.title}</h3>
            <p className="text-yellow-200/45 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* ── HOW TO CONNECT ───────────────────────────────── */}
      <section className="bg-black/30 border border-yellow-900/25 rounded-xl p-8 space-y-5">
        <h2 className="text-yellow-500 font-bold text-xl">Cómo conectarse</h2>
        <ol className="space-y-3 text-yellow-200/65 text-sm list-decimal list-inside">
          <li>
            <span>Descargá el cliente WoW 3.3.5a (build 12340) — </span>
            <a
              href="https://gofile.io/d/j6ddPB"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-400 hover:text-yellow-300 underline underline-offset-2 transition-colors"
            >
              link de descarga
            </a>
          </li>
          <li>
            Editá{" "}
            <code className="bg-yellow-900/20 text-yellow-400 px-1.5 py-0.5 rounded text-xs">
              Data/enUS/realmlist.wtf
            </code>
          </li>
          <li>
            Poné:{" "}
            <code className="bg-yellow-900/20 text-yellow-400 px-2 py-0.5 rounded text-xs">
              set realmlist 187.127.37.113
            </code>
          </li>
          <li>Creá tu cuenta desde esta web en la sección Registrarse</li>
          <li>¡Iniciá sesión y a jugar!</li>
        </ol>
      </section>
    </div>
  );
}
