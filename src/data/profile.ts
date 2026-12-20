export interface Profile {
  name: string;
  bio: string;
  /** public/ 기준 이미지 경로. 없으면 이름 첫 글자를 표시한다. */
  imageSrc?: string;
}

export interface LinkItem {
  id: string;
  title: string;
  url: string;
}

// TODO: 아래는 모두 보여 주기용 더미 값. 실제 이름, 소개, 사진, 링크 주소로 교체
export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  imageSrc: "/profile-placeholder.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com" },
];
