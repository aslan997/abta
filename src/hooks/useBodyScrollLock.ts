"use client";

import { useEffect } from "react";

/**
 * Prevents the page behind an overlay from scrolling. Compensates for the
 * scrollbar width so the layout does not jump when the lock is applied.
 */
export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const { body, documentElement } = document;
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;
    const previousPadding = body.style.paddingRight;

    body.dataset.scrollLocked = "true";
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      delete body.dataset.scrollLocked;
      body.style.paddingRight = previousPadding;
    };
  }, [locked]);
}
