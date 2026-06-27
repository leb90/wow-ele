import { NextRequest, NextResponse } from "next/server";
import { charDb } from "@/lib/db";

const CLASS_NAMES: Record<number, string> = {
  1: "Guerrero", 2: "Paladín", 3: "Cazador", 4: "Pícaro", 5: "Sacerdote",
  6: "Caballero de la Muerte", 7: "Chamán", 8: "Mago", 9: "Brujo", 11: "Druida",
};
const RACE_NAMES: Record<number, string> = {
  1: "Humano", 2: "Orco", 3: "Enano", 4: "Elfo de la Noche", 5: "No-muerto",
  6: "Tauren", 7: "Gnomo", 8: "Troll", 10: "Elfo de Sangre", 11: "Draenei",
};

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type") || "level";

  let query = "";
  if (type === "level") {
    query = `SELECT name, class, race, level, totaltime
             FROM characters WHERE account NOT IN (SELECT id FROM acore_auth.account WHERE username LIKE 'bot%')
             ORDER BY level DESC, totaltime DESC LIMIT 50`;
  } else if (type === "honor") {
    query = `SELECT name, class, race, level, totalKills
             FROM characters WHERE account NOT IN (SELECT id FROM acore_auth.account WHERE username LIKE 'bot%')
             ORDER BY totalKills DESC LIMIT 50`;
  } else if (type === "online") {
    query = `SELECT name, class, race, level, online
             FROM characters WHERE online = 1
             ORDER BY level DESC LIMIT 50`;
  }

  const [rows] = await charDb.query<any[]>(query);
  const chars = (rows as any[]).map((r) => ({
    ...r,
    className: CLASS_NAMES[r.class] || "Desconocido",
    raceName: RACE_NAMES[r.race] || "Desconocido",
  }));

  return NextResponse.json(chars);
}
