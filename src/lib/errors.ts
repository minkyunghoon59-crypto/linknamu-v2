export class DatabaseConfigError extends Error {
  constructor() {
    super("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
    this.name = "DatabaseConfigError";
  }
}

export class ClickReadError extends Error {
  constructor(cause: unknown) {
    super("클릭 수를 조회하지 못했습니다.", { cause });
    this.name = "ClickReadError";
  }
}

export class ClickFetchError extends Error {
  constructor(status: number) {
    super(`클릭 수 API가 오류를 반환했습니다: ${status}`);
    this.name = "ClickFetchError";
  }
}

export class ClickRecordError extends Error {
  constructor(linkId: string, cause: unknown) {
    super(`클릭 수를 저장하지 못했습니다: ${linkId}`, { cause });
    this.name = "ClickRecordError";
  }
}
