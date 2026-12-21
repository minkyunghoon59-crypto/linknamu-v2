"use client";

import type { MouseEvent } from "react";
import type { LinkItem } from "@/data/profile";

interface LinkCardProps {
  link: LinkItem;
}

export function LinkCard({ link }: LinkCardProps) {
  // 페이지 이동을 막지 않도록 응답을 기다리지 않고 기록한다.
  function handleClick() {
    navigator.sendBeacon(`/api/clicks/${encodeURIComponent(link.id)}`);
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
      className="flex min-h-16 w-full items-center justify-center rounded-3xl border border-white/70 bg-white/45 px-6 py-5 text-center font-semibold shadow-glass backdrop-blur-xl backdrop-saturate-150 transition-colors duration-200 hover:bg-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800 active:bg-white/80 motion-reduce:transition-none dark:border-white/15 dark:bg-white/[0.08] dark:shadow-glass-dark dark:hover:bg-white/[0.14] dark:focus-visible:outline-emerald-300 dark:active:bg-white/20"
    >
      {link.title}
      <span className="sr-only"> (새 탭에서 열림)</span>
    </a>
  );
}
