import type { KeyboardEvent, MutableRefObject } from "react";

export function handleRovingTabKeyDown(
  event: KeyboardEvent<HTMLButtonElement>,
  currentIndex: number,
  total: number,
  tabRefs: MutableRefObject<Array<HTMLButtonElement | null>>,
  onSelect: (nextIndex: number) => void
) {
  let next = currentIndex;
  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
    next = (currentIndex + 1) % total;
  } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    next = (currentIndex - 1 + total) % total;
  } else if (event.key === "Home") {
    next = 0;
  } else if (event.key === "End") {
    next = total - 1;
  } else {
    return;
  }

  event.preventDefault();
  onSelect(next);
  tabRefs.current[next]?.focus();
}
