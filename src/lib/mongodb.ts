import { MongoClient, type Db } from "mongodb";
import { DatabaseConfigError } from "@/lib/errors";

// 개발 서버의 핫 리로드 때마다 연결이 새로 생기지 않도록 전역에 보관한다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClientPromise?: Promise<MongoClient>;
};

export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new DatabaseConfigError();
  }

  globalForMongo.mongoClientPromise ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  }).connect();

  try {
    const client = await globalForMongo.mongoClientPromise;
    return client.db(process.env.MONGODB_DB || "linknamu");
  } catch (error) {
    // 실패한 연결을 버려 다음 요청에서 다시 시도하게 한다.
    globalForMongo.mongoClientPromise = undefined;
    throw error;
  }
}
