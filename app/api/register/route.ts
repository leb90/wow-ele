import { NextRequest, NextResponse } from "next/server";
import { authDb } from "@/lib/db";
import crypto from "crypto";

function srpVerifier(username: string, password: string): { salt: Buffer; verifier: Buffer } {
  const N = BigInt("0x894B645E89E1535BBDAD5B8B290650530801B18EBFBF5E8FAB3C82872A3E9BB7");
  const g = BigInt(7);

  const salt = crypto.randomBytes(32);
  const identity = crypto.createHash("sha1")
    .update(`${username.toUpperCase()}:${password.toUpperCase()}`)
    .digest();

  const xHash = crypto.createHash("sha1").update(salt).update(identity).digest();
  const xBuf = Buffer.from(xHash).reverse();
  const x = BigInt("0x" + xBuf.toString("hex"));
  const v = modPow(g, x, N);

  const vBuf = Buffer.alloc(32);
  const vHex = v.toString(16).padStart(64, "0");
  Buffer.from(vHex, "hex").reverse().copy(vBuf);

  return { salt, verifier: vBuf };
}

function modPow(base: bigint, exp: bigint, mod: bigint): bigint {
  let result = BigInt(1);
  base = base % mod;
  while (exp > BigInt(0)) {
    if (exp % BigInt(2) === BigInt(1)) result = (result * base) % mod;
    exp = exp / BigInt(2);
    base = (base * base) % mod;
  }
  return result;
}

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();

  if (!username || !password) {
    return NextResponse.json({ error: "Usuario y contraseña requeridos" }, { status: 400 });
  }
  if (username.length < 3 || username.length > 16) {
    return NextResponse.json({ error: "El usuario debe tener entre 3 y 16 caracteres" }, { status: 400 });
  }
  if (password.length < 4) {
    return NextResponse.json({ error: "La contraseña debe tener al menos 4 caracteres" }, { status: 400 });
  }
  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    return NextResponse.json({ error: "El usuario solo puede tener letras, números y guión bajo" }, { status: 400 });
  }

  const [existing] = await authDb.query<any[]>(
    "SELECT id FROM account WHERE username = ?",
    [username.toUpperCase()]
  );
  if ((existing as any[]).length > 0) {
    return NextResponse.json({ error: "Ese nombre de usuario ya existe" }, { status: 409 });
  }

  const { salt, verifier } = srpVerifier(username, password);

  await authDb.query(
    "INSERT INTO account (username, salt, verifier, expansion) VALUES (?, ?, ?, 2)",
    [username.toUpperCase(), salt, verifier]
  );

  return NextResponse.json({ success: true, message: `Cuenta "${username}" creada exitosamente` });
}
