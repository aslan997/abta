import type { CSSProperties } from "react";

/** Inline style that staggers a CSS entrance animation (see styles/entrance.module.css). */
export const entranceDelay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
