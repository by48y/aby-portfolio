"use client";

import { useEffect, useState } from "react";

export interface ChapterItem {
  id: string;
  label: string;
}

export function VerticalChapterRail({ chapters }: { chapters: readonly ChapterItem[] }) {
  const [activeId, setActiveId] = useState(chapters[0]?.id ?? "");

  useEffect(() => {
    const elements = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [chapters]);

  return (
    <aside
      aria-label="Navigasi bab halaman"
      className="fixed right-5 top-1/2 z-50 hidden -translate-y-1/2 xl:block"
    >
      <div className="flex w-9 flex-col items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-[rgba(247,244,239,0.88)] py-3.5 shadow-[0_8px_24px_rgba(49,54,7,0.12)] backdrop-blur-md">
        {chapters.map((chapter) => {
          const active = activeId === chapter.id;
          return (
            <a
              key={chapter.id}
              aria-current={active ? "location" : undefined}
              aria-label={`Lompat ke ${chapter.label}`}
              className="group relative flex h-5 w-5 items-center justify-center"
              href={`#${chapter.id}`}
              title={chapter.label}
            >
              <span
                className={`pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm transition-opacity duration-200 ${
                  active
                    ? "bg-[var(--bg-olive)] text-[var(--bg-paper)] opacity-100"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-paper)] text-[var(--ink-primary)] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                }`}
              >
                {chapter.label}
              </span>
              <span
                aria-hidden="true"
                className={`block rounded-full transition-all duration-200 ${
                  active
                    ? "h-4 w-2 bg-[var(--accent-pink)]"
                    : "h-2 w-2 bg-[rgba(49,54,7,0.36)] group-hover:scale-125 group-hover:bg-[var(--bg-olive)]"
                }`}
              />
            </a>
          );
        })}
      </div>
    </aside>
  );
}
