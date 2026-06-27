import { NextResponse } from "next/server";
import { authDb, charDb } from "@/lib/db";
import net from "net";

async function checkPort(host: string, port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    socket.setTimeout(3000);
    socket.on("connect", () => { socket.destroy(); resolve(true); });
    socket.on("error", () => resolve(false));
    socket.on("timeout", () => { socket.destroy(); resolve(false); });
    socket.connect(port, host);
  });
}

export async function GET() {
  try {
    const [worldOnline, authOnline] = await Promise.all([
      checkPort("187.127.37.113", 8085),
      checkPort("187.127.37.113", 3724),
    ]);

    const [playersOnline] = await charDb.query<any[]>(
      "SELECT COUNT(*) as count FROM characters WHERE online = 1"
    );
    const [totalAccounts] = await authDb.query<any[]>(
      "SELECT COUNT(*) as count FROM account"
    );
    const [totalChars] = await charDb.query<any[]>(
      "SELECT COUNT(*) as count FROM characters"
    );

    return NextResponse.json({
      worldserver: worldOnline,
      authserver: authOnline,
      playersOnline: (playersOnline as any)[0].count,
      totalAccounts: (totalAccounts as any)[0].count,
      totalCharacters: (totalChars as any)[0].count,
    });
  } catch {
    return NextResponse.json({ worldserver: false, authserver: false, playersOnline: 0, totalAccounts: 0, totalCharacters: 0 });
  }
}
