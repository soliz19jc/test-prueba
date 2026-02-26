import { NextResponse } from "next/server";

const MIN_LENGTH = 3;
const MAX_LENGTH = 50;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Solicitud inválida." },
      { status: 400 }
    );
  }

  const { username, password } = body;

  if (
    typeof username !== "string" ||
    typeof password !== "string" ||
    username.trim().length < MIN_LENGTH ||
    username.trim().length > MAX_LENGTH ||
    password.length < MIN_LENGTH ||
    password.length > MAX_LENGTH
  ) {
    return NextResponse.json(
      { success: false, message: "Credenciales inválidas." },
      { status: 401 }
    );
  }

  if (username.trim() === "admin" && password === "password") {
    const response = NextResponse.json({ success: true });
    response.cookies.set("session", "authenticated", {
      httpOnly: true,
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 8, // 8 horas
    });
    return response;
  }

  return NextResponse.json(
    { success: false, message: "Credenciales inválidas." },
    { status: 401 }
  );
}
