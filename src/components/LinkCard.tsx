"use client";

import type { MouseEvent } from "react";
import type { LinkItem } from "@/data/profile";

interface LinkCardProps {
  link: LinkItem;
  clickCount: number;
  onLinkClick: (linkId: string) => void;
}

export function LinkCard({ link, clickCount, onLinkClick }: LinkCardProps) {
  function handleClick() {
    onLinkClick(link.id);
  }

  // 휠 클릭으로 새 탭을 열 때는 click 이벤트가 발생하지 않는다.
  function handleAuxClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button === 1) {
      handleClick();
    }
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      onAuxClick={handleAuxClick}
      className="grid min-h-16 w-full grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-3xl border border-white/70 bg-white/45 px-6 py-5 text-center font-semibold shadow-glass backdrop-blur-xl backdrop-saturate-150 transition-colors duration-200 hover:bg-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800 active:bg-white/80 motion-reduce:transition-none dark:border-white/15 dark:bg-white/[0.08] dark:shadow-glass-dark dark:hover:bg-white/[0.14] dark:focus-visible:outline-emerald-300 dark:active:bg-white/20"
    >
      <span className="col-start-2">{link.title}</span>
      <span className="justify-self-end whitespace-nowrap text-xs font-normal tabular-nums text-stone-600 dark:text-orange-100/75">
        <span className="sr-only">클릭 수 </span>
        {clickCount.toLocaleString("ko-KR")}회
      </span>
      <span className="sr-only"> (새 탭에서 열림)</span>
    </a>
  );
}
