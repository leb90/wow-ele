import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "WoW-Ele | Servidor privado WotLK",
  description: "Servidor privado de World of Warcraft 3.3.5a con playerbots",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen" style={{ background: "linear-gradient(135deg, #0d0d0d 0%, #0a0a1a 100%)" }}>
        <nav className="border-b border-yellow-900/40 bg-black/60 backdrop-blur sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-yellow-500 tracking-widest uppercase">
              ⚔ WoW-Ele
            </Link>
            <div className="flex gap-6 text-sm">
              <Link href="/" className="text-yellow-200/70 hover:text-yellow-400 transition-colors">Inicio</Link>
              <Link href="/register" className="text-yellow-200/70 hover:text-yellow-400 transition-colors">Registrarse</Link>
              <Link href="/ranking" className="text-yellow-200/70 hover:text-yellow-400 transition-colors">Ranking</Link>
              <Link href="/status" className="text-yellow-200/70 hover:text-yellow-400 transition-colors">Estado</Link>
            </div>
          </div>
        </nav>
        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        <footer className="text-center text-yellow-900/60 text-xs py-6 border-t border-yellow-900/20 mt-12">
          WoW-Ele · Servidor privado WotLK 3.3.5a · Solo para uso privado
        </footer>
      </body>
    </html>
  );
}
