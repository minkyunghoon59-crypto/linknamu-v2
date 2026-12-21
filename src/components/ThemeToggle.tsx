"use client";

export function ThemeToggle() {
  function handleToggle() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // 저장소가 차단된 환경에서는 현재 화면에만 적용한다.
    }
  }

  // 아이콘은 CSS로 전환해 서버와 클라이언트의 렌더 결과를 일치시킨다.
  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="밝은 화면과 어두운 화면 전환"
      className="flex h-11 w-11 items-center justify-center rounded-full text-stone-600 transition-colors hover:bg-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-800 dark:text-orange-100/80 dark:hover:bg-white/10 dark:focus-visible:outline-emerald-300"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
      >
        <path className="dark:hidden" d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z" />
        <g className="hidden dark:block">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </g>
      </svg>
    </button>
  );
}
