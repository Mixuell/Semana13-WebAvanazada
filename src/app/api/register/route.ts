import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function getDbErrorMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);

  if (message.includes("Can't reach database server")) {
    return "No se puede conectar a la base de datos. Verifica DATABASE_URL en .env.local y que Supabase esté activo.";
  }

  if (
    message.includes("Authentication failed") ||
    message.includes("password authentication failed")
  ) {
    return "Contraseña de base de datos incorrecta. Reemplaza [YOUR-PASSWORD] en DATABASE_URL.";
  }

  if (
    message.includes('relation "User" does not exist') ||
    message.includes("P2021")
  ) {
    return 'La tabla User no existe. Ejecuta: npx prisma db push';
  }

  if (process.env.NODE_ENV === "development") {
    return `Error de base de datos: ${message}`;
  }

  return "Error al registrar usuario";
}

export async function POST(request: Request) {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      {
        error:
          "DATABASE_URL no configurada. Agrégala en .env.local con tu conexión de Supabase.",
      },
      { status: 500 }
    );
  }

  if (process.env.DATABASE_URL.includes("[YOUR-PASSWORD]")) {
    return NextResponse.json(
      {
        error:
          "Reemplaza [YOUR-PASSWORD] en DATABASE_URL por la contraseña real de Supabase.",
      },
      { status: 500 }
    );
  }

  try {
    const { name, email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email y contraseña son requeridos" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "La contraseña debe tener al menos 6 caracteres" },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "El email ya está registrado" },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.create({
      data: {
        name: name?.trim() || null,
        email: normalizedEmail,
        password: hashedPassword,
      },
    });

    return NextResponse.json(
      { message: "Usuario registrado correctamente" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { error: getDbErrorMessage(error) },
      { status: 500 }
    );
  }
}
