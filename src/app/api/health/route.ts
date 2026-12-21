import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    name: "Аркана",
    practices: ["tarot", "numerology", "astrology", "runes"],
    message: "Портал мистических практик готов к работе",
  });
}
