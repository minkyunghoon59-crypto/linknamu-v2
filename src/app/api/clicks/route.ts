import { links } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";
import { DatabaseConfigError } from "@/lib/errors";
import { logger } from "@/lib/logger";

export async function GET() {
  try {
    const counts = await getClickCounts(links.map((link) => link.id));
    return Response.json(counts, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    logger.error("클릭 수 조회 실패", error);
    const status = error instanceof DatabaseConfigError ? 503 : 500;
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status });
  }
}
