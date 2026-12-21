import { NextResponse } from "next/server";
import { isDatabaseUrlPlaceholder } from "@/lib/auth/database-url";
import { isPrismaConnectionError } from "@/lib/db/is-prisma-connection-error";
import { prisma } from "@/lib/db/prisma";

export async function GET() {
  const databaseUrl = process.env.DATABASE_URL;
  let database: "ok" | "misconfigured" | "unreachable" = "misconfigured";
  let databaseHint: string | undefined;

  if (typeof databaseUrl === "string" && !isDatabaseUrlPlaceholder(databaseUrl)) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      database = "ok";
    } catch (error) {
      database = "unreachable";
      const message = error instanceof Error ? error.message : "";

      if (message.includes("Authentication failed")) {
        databaseHint =
          "Логин/пароль не приняты: сверьте DATABASE_URL с docker-compose (arcana/arcana) " +
          "или сбросьте том (docker compose down -v && docker compose up -d postgres). " +
          "На Windows порт 5432 мог занять другой PostgreSQL — проверьте, что клиент ходит в контейнер arcana-postgres.";
      } else if (message.includes("Can't reach database server")) {
        databaseHint = "Сервер БД не отвечает на host:port из DATABASE_URL. Контейнер запущен?";
      }
    }
  } else if (typeof databaseUrl === "string" && isDatabaseUrlPlaceholder(databaseUrl)) {
    databaseHint = "Замените USER:PASSWORD в webapp/.env.local на реальные учётные данные.";
  }

  const status = database === "ok" ? "ok" : "degraded";

  return NextResponse.json({
    status,
    name: "Аркана",
    database,
    ...(process.env.NODE_ENV !== "production" && databaseHint ? { databaseHint } : {}),
    practices: ["tarot", "numerology", "astrology", "runes"],
    message:
      database === "ok"
        ? "Портал мистических практик готов к работе"
        : "PostgreSQL недоступен — OAuth и dev login не сохранят пользователя",
  });
}
