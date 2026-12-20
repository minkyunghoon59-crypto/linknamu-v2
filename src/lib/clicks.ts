import { ClickRecordError, DatabaseConfigError } from "@/lib/errors";
import { getDb } from "@/lib/mongodb";

interface ClickDocument {
  /** 링크 id */
  _id: string;
  count: number;
  updatedAt: Date;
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
