import Link from "next/link";
import ServerStatus from "@/components/ServerStatus";

export default function Home() {
  return (
    <div>
      {/* ── HERO — full viewport width ───────────────────── */}
      <section className="relative overflow-hidden text-center py-36 px-6 space-y-7">
        {/* Lich King background image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("https://i0.wp.com/www.pcmrace.com/wp-content/uploads/2022/04/Lich_King_Key_Art-copyb.jpg?fit=3499%2C1956&ssl=1")`,
            backgroundSize: "cover",
            backgroundPosition: "center top",
            backgroundRepeat: "no-repeat",
          }}
        />
        {/* dark gradient overlay so text stays readable */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(to bottom, rgba(3,2,14,0.25) 0%, rgba(3,2,14,0.5) 55%, #03020e 100%),
              linear-gradient(to right, rgba(3,2,14,0.5) 0%, transparent 25%, transparent 75%, rgba(3,2,14,0.5) 100%)
            `,
          }}
        />

        {/* content sits above overlays */}
        <div className="relative z-10 space-y-2">
          <p className="text-yellow-500/80 text-xs uppercase tracking-[0.3em]">Servidor Privado · WotLK 3.3.5a</p>
          <h1
            className="text-6xl md:text-7xl font-black text-yellow-400 tracking-wide"
            style={{ textShadow: "0 0 30px rgba(201,162,39,0.7), 0 0 70px rgba(201,162,39,0.3)" }}
          >
            WoW‑Ele
          </h1>
          <p className="text-yellow-100/60 text-lg max-w-lg mx-auto leading-relaxed">
            Playerbots · Raids con amigos · Servidor dedicado en Brasil
          </p>
        </div>

        {/* CTA buttons */}
        <div className="relative z-10 flex flex-wrap gap-4 justify-center pt-2">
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
            className="border-2 border-yellow-600/70 hover:border-yellow-400 text-yellow-300 hover:text-yellow-100 font-bold px-8 py-3 rounded uppercase tracking-wide transition-colors backdrop-blur-sm bg-black/20"
          >
            Crear cuenta
          </Link>
          <Link
            href="/ranking"
            className="border border-yellow-900/60 hover:border-yellow-700 text-yellow-600 hover:text-yellow-400 font-bold px-8 py-3 rounded uppercase tracking-wide transition-colors backdrop-blur-sm bg-black/20"
          >
            Ver ranking
          </Link>
        </div>

        <div className="relative z-10 font-mono text-yellow-700/80 text-sm pt-1">
          realmlist:{" "}
          <span className="text-yellow-500 select-all">187.127.37.113</span>
        </div>
      </section>

      {/* ── REST — back in container ─────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 pb-12 space-y-14 mt-14">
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
    </div>
  );
}
