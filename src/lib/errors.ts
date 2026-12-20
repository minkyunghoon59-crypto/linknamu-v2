export class DatabaseConfigError extends Error {
  constructor() {
    super("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
    this.name = "DatabaseConfigError";
  }
}

export class ClickRecordError extends Error {
  constructor(linkId: string, cause: unknown) {
    super(`클릭 수를 저장하지 못했습니다: ${linkId}`, { cause });
    this.name = "ClickRecordError";
  }
}
