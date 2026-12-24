import { ClickReadError, ClickRecordError, DatabaseConfigError } from "@/lib/errors";
import { getDb } from "@/lib/mongodb";

interface ClickDocument {
  /** 링크 id */
  _id: string;
  count: number;
  updatedAt: Date;
}

/** 링크 id별 클릭 수 */
export type ClickCounts = Record<string, number>;

/** 아직 클릭이 없는 링크는 0으로 채운다. */
export async function getClickCounts(linkIds: string[]): Promise<ClickCounts> {
  try {
    const db = await getDb();
    const documents = await db
      .collection<ClickDocument>("clicks")
      .find({ _id: { $in: linkIds } })
      .toArray();
    const savedCounts = new Map(documents.map(({ _id, count }) => [_id, count]));
    return Object.fromEntries(linkIds.map((id) => [id, savedCounts.get(id) ?? 0]));
  } catch (error) {
    if (error instanceof DatabaseConfigError) {
      throw error;
    }
    throw new ClickReadError(error);
  }
}

export async function recordClick(linkId: string): Promise<void> {
  try {
    const db = await getDb();
    await db
      .collection<ClickDocument>("clicks")
      .updateOne(
        { _id: linkId },
        { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
        { upsert: true },
      );
  } catch (error) {
    if (error instanceof DatabaseConfigError) {
      throw error;
    }
    throw new ClickRecordError(linkId, error);
  }
}
