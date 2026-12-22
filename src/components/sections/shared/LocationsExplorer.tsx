"use client";

import { m } from "framer-motion";
import { MapPin } from "lucide-react";
import { useId, useState } from "react";

import { locations, serviceModeLabels } from "@/data/locations";
import type { ServiceMode } from "@/types";

import styles from "./LocationsExplorer.module.css";

type Filter = "all" | ServiceMode;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All hubs" },
  { value: "center", label: serviceModeLabels.center },
  { value: "home", label: serviceModeLabels.home },
  { value: "school", label: serviceModeLabels.school },
];

type LocationsExplorerProps = {
  headingLevel?: "h3" | "h4";
};

/**
 * Discovery UI for the illustrative service hubs: a service filter, an
 * abstract (not-to-scale) map and a card list that highlight each other.
 */
export function LocationsExplorer({ headingLevel = "h3" }: LocationsExplorerProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const filterLabelId = useId();
  const Heading = headingLevel;

  const visible = locations.filter((location) => filter === "all" || location.modes.includes(filter));
  const visibleIds = new Set(visible.map((location) => location.id));

  return (
    <div className={styles.explorer}>
      <div className={styles.toolbar}>
        <p id={filterLabelId} className={styles.filterLabel}>
          Filter by service setting
        </p>
        <div role="group" aria-labelledby={filterLabelId} className={styles.filters}>
          {filters.map((option) => (
            <button
              key={option.value}
              type="button"
              className={styles.filter}
              aria-pressed={filter === option.value}
              onClick={() => setFilter(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p className={styles.status} role="status">
          Showing {visible.length} illustrative {visible.length === 1 ? "hub" : "hubs"}
        </p>
      </div>

      <div className={styles.layout}>
        <figure className={styles.map}>
          <MapArtwork />
          {locations.map((location) => {
            const isVisible = visibleIds.has(location.id);
            return (
              <span
                key={location.id}
                className={styles.pin}
                data-visible={isVisible}
                data-active={activeId === location.id}
                style={{ left: `${location.map.x}%`, top: `${location.map.y}%` }}
                aria-hidden="true"
              >
                <span className={styles.pinDot} />
                <span className={styles.pinLabel}>{location.name.replace(" Hub", "")}</span>
              </span>
            );
          })}
          <figcaption className={styles.caption}>
            Abstract illustration of Maryland · not to scale · locations are illustrative examples
          </figcaption>
        </figure>

        <ul role="list" className={styles.list}>
          {visible.map((location) => (
              <m.li
                key={`${filter}-${location.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={styles.card}
                data-active={activeId === location.id}
                onMouseEnter={() => setActiveId(location.id)}
                onMouseLeave={() => setActiveId(null)}
              >
                <div className={styles.cardTop}>
                  <MapPin aria-hidden="true" className={styles.cardIcon} />
                  <span className={styles.badge}>Illustrative</span>
                </div>
                <Heading className={styles.cardTitle}>{location.name}</Heading>
                <p className={styles.region}>{location.region}</p>
                <p className={styles.areas}>{location.areas.join(" · ")}</p>
                <ul role="list" className={styles.modes} aria-label="Service settings shown">
                  {location.modes.map((mode) => (
                    <li key={mode}>{serviceModeLabels[mode]}</li>
                  ))}
                </ul>
              </m.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Soft, abstract landform suggesting Maryland and the Chesapeake Bay. */
function MapArtwork() {
  return (
    <svg className={styles.mapArt} viewBox="0 0 400 300" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="map-dots" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="#9BAF9A" opacity="0.55" />
        </pattern>
      </defs>
      <path
        d="M14 64 C 90 52, 190 48, 300 46 C 318 46, 338 50, 352 56 L 356 120 C 350 150, 372 190, 386 230 C 360 238, 330 226, 318 206 C 300 176, 296 140, 284 118 C 278 150, 280 196, 262 232 C 248 256, 214 262, 196 244 C 176 222, 160 214, 136 200 C 116 186, 96 150, 70 120 C 52 98, 30 88, 14 64 Z"
        fill="url(#map-dots)"
      />
      <path
        d="M284 118 C 278 150, 280 196, 262 232 C 268 214, 270 170, 284 118 Z"
        fill="#D3DDD0"
        opacity="0.7"
      />
      <path
        d="M300 70 C 290 110, 292 150, 300 186 C 306 210, 320 230, 330 250"
        fill="none"
        stroke="#9BAF9A"
        strokeWidth="1.2"
        strokeDasharray="3 5"
        opacity="0.8"
      />
    </svg>
  );
}
