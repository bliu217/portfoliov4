import { readdirSync } from "fs";
import { join } from "path";
import { NextResponse } from "next/server";

const ART_FOLDER = join(process.cwd(), "public", "images", "art");

export async function GET() {
  try {
    const files = readdirSync(ART_FOLDER);
    const images = files
      .filter((f) => f.toLowerCase().endsWith(".webp"))
      .sort()
      .map((f) => `/images/art/${f}`);
    return NextResponse.json({ images });
  } catch {
    return NextResponse.json({ images: [] });
  }
}
