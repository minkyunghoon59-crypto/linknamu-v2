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

// TODO: 사진과 LinkedIn, Blog 주소는 아직 더미 값. 실제 값으로 교체
export const profile: Profile = {
  name: "민경훈",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  imageSrc: "/profile-placeholder.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/minkyunghoon59-crypto" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com" },
];
