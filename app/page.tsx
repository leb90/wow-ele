import Link from "next/link";
import ServerStatus from "@/components/ServerStatus";

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center py-16 space-y-6">
        <h1 className="text-5xl font-bold text-yellow-500 tracking-wide drop-shadow-lg">
          WoW-Ele
        </h1>
        <p className="text-yellow-200/60 text-lg max-w-xl mx-auto">
          Servidor privado WotLK 3.3.5a · Playerbots · Raids para grupos pequeños
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/register"
            className="bg-yellow-600 hover:bg-yellow-500 text-black font-bold px-8 py-3 rounded transition-colors uppercase tracking-wide"
          >
            Crear cuenta
          </Link>
          <Link
            href="/ranking"
            className="border border-yellow-700 hover:border-yellow-500 text-yellow-400 hover:text-yellow-300 font-bold px-8 py-3 rounded transition-colors uppercase tracking-wide"
          >
            Ver ranking
          </Link>
        </div>
        <div className="mt-4 font-mono text-yellow-700 text-sm">
          realmlist: <span className="text-yellow-400">187.127.37.113</span>
        </div>
      </section>

      <ServerStatus />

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
            className="bg-black/40 border border-yellow-900/30 rounded-lg p-6 space-y-3"
          >
            <div className="text-3xl">{item.icon}</div>
            <h3 className="text-yellow-400 font-bold text-lg">{item.title}</h3>
            <p className="text-yellow-200/50 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="bg-black/40 border border-yellow-900/30 rounded-lg p-6">
        <h2 className="text-yellow-500 font-bold text-xl mb-4">Cómo conectarse</h2>
        <ol className="space-y-2 text-yellow-200/70 text-sm list-decimal list-inside">
          <li>Descargá el cliente WoW 3.3.5a (build 12340)</li>
          <li>
            Editá{" "}
            <code className="bg-yellow-900/20 text-yellow-400 px-1 rounded">
              Data/enUS/realmlist.wtf
            </code>
          </li>
          <li>
            Poné:{" "}
            <code className="bg-yellow-900/20 text-yellow-400 px-2 py-0.5 rounded">
              set realmlist 187.127.37.113
            </code>
          </li>
          <li>Creá tu cuenta desde esta web y listo</li>
        </ol>
      </section>
    </div>
  );
}
