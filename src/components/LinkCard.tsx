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
      className="flex min-h-14 w-full items-center justify-center rounded-xl border border-stone-300 bg-white px-5 py-4 text-center font-medium transition-colors hover:border-emerald-700 hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 active:bg-emerald-100 dark:border-stone-700 dark:bg-stone-800 dark:hover:border-emerald-400 dark:hover:bg-stone-700 dark:active:bg-stone-600"
    >
      {link.title}
      <span className="sr-only"> (새 탭에서 열림)</span>
    </a>
  );
}
