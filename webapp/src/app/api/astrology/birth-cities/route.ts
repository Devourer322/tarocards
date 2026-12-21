import { NextResponse } from "next/server";
import { BIRTH_CITIES, DEFAULT_BIRTH_CITY_ID } from "@/lib/astrology/birth-cities";

export async function GET() {
  return NextResponse.json({
    cities: BIRTH_CITIES.map((city) => ({ id: city.id, name: city.name })),
    defaultCityId: DEFAULT_BIRTH_CITY_ID,
  });
}