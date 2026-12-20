import { links } from "@/data/profile";
import { recordClick } from "@/lib/clicks";
import { DatabaseConfigError } from "@/lib/errors";
import { logger } from "@/lib/logger";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(_request: Request, { params }: RouteContext) {
  const { id } = await params;

  // 등록된 링크만 집계해 임의의 id가 DB에 쌓이지 않게 한다.
  if (!links.some((link) => link.id === id)) {
    return Response.json({ error: "등록되지 않은 링크입니다." }, { status: 404 });
  }

  try {
    await recordClick(id);
    return new Response(null, { status: 204 });
  } catch (error) {
    logger.error("클릭 집계 실패", error);
    const status = error instanceof DatabaseConfigError ? 503 : 500;
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status });
  }
}
