"use client";

import { useEffect, useState } from "react";
import { LinkCard } from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";
import type { ClickCounts } from "@/lib/clicks";
import { ClickFetchError } from "@/lib/errors";
import { logger } from "@/lib/logger";

interface LinkListProps {
  links: LinkItem[];
}

async function fetchClickCounts(signal: AbortSignal): Promise<ClickCounts> {
  const response = await fetch("/api/clicks", { cache: "no-store", signal });
  if (!response.ok) {
    throw new ClickFetchError(response.status);
  }
  return response.json();
}

export function LinkList({ links }: LinkListProps) {
  const [savedCounts, setSavedCounts] = useState<ClickCounts>({});
  // 조회 응답이 늦게 와도 그 사이의 클릭이 지워지지 않도록 따로 센다.
  const [newClicks, setNewClicks] = useState<ClickCounts>({});

  useEffect(() => {
    const controller = new AbortController();

    async function loadCounts() {
      try {
        setSavedCounts(await fetchClickCounts(controller.signal));
      } catch (error) {
        if (!controller.signal.aborted) {
          logger.error("클릭 수 조회 실패", error);
        }
      }
    }

    void loadCounts();
    return () => controller.abort();
  }, []);

  function handleLinkClick(linkId: string) {
    // 페이지 이동을 막지 않도록 응답을 기다리지 않고 기록한다.
    const isQueued = navigator.sendBeacon(`/api/clicks/${encodeURIComponent(linkId)}`);
    if (isQueued) {
      setNewClicks((prev) => ({ ...prev, [linkId]: (prev[linkId] ?? 0) + 1 }));
    }
  }

  return (
    <ul className="flex flex-col gap-6">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            clickCount={(savedCounts[link.id] ?? 0) + (newClicks[link.id] ?? 0)}
            onLinkClick={handleLinkClick}
          />
        </li>
      ))}
    </ul>
  );
}
