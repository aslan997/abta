import type { ServiceIconName } from "@/types";

type ServiceIconProps = {
  name: ServiceIconName;
  className?: string;
};

/**
 * Custom line icons for each service, drawn on a shared 32px grid with a
 * consistent 1.6 stroke and a single coral accent so they read as a family.
 */
export function ServiceIcon({ name, className }: ServiceIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}

const accent = "#E9A18E";

const paths: Record<ServiceIconName, React.ReactNode> = {
  sprout: (
    <>
      <path d="M16 28V15" />
      <path d="M16 18c-5.5.4-9-2.6-9.5-8 5.4-.3 9 2.6 9.5 8Z" />
      <path d="M16 15.5c.3-5 3.4-8 8.6-8.4.2 5.1-3 8.2-8.6 8.4Z" />
      <path d="M10 28h12" />
      <circle cx="24.6" cy="7.1" r="1.3" fill={accent} stroke="none" />
    </>
  ),
  blocks: (
    <>
      <rect x="5" y="17" width="10" height="10" rx="2" />
      <rect x="17" y="17" width="10" height="10" rx="2" />
      <rect x="11" y="5" width="10" height="10" rx="2" transform="rotate(8 16 10)" />
      <circle cx="16" cy="10" r="1.6" fill={accent} stroke="none" />
    </>
  ),
  home: (
    <>
      <path d="M5 14.5 16 5.5l11 9" />
      <path d="M8 12.5V26a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V12.5" />
      <path
        d="M16 23.2s-4-2.4-4-5.2a2.2 2.2 0 0 1 4-1.3 2.2 2.2 0 0 1 4 1.3c0 2.8-4 5.2-4 5.2Z"
        fill={accent}
        stroke={accent}
        strokeWidth="1"
      />
    </>
  ),
  caregivers: (
    <>
      <circle cx="11" cy="8" r="3" />
      <path d="M5.5 27v-7.5a5.5 5.5 0 0 1 11 0V27" />
      <circle cx="22.5" cy="14" r="2.4" fill={accent} stroke={accent} strokeWidth="1" />
      <path d="M18.5 27v-4.5a4 4 0 0 1 8 0V27" />
      <path d="M16.5 21.5 18.5 23" />
    </>
  ),
  conversation: (
    <>
      <path d="M4.5 8.5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-6l-4.5 3.5v-3.5a2.5 2.5 0 0 1-2.5-2.5Z" />
      <path d="M23.5 12.5h1a3 3 0 0 1 3 3v4.5a2.5 2.5 0 0 1-2.5 2.5V26l-4.5-3.5h-4.5a3 3 0 0 1-2.4-1.2" />
      <circle cx="10" cy="11" r="1" fill={accent} stroke="none" />
      <circle cx="13" cy="11" r="1" fill={accent} stroke="none" />
      <circle cx="16" cy="11" r="1" fill={accent} stroke="none" />
    </>
  ),
  book: (
    <>
      <path d="M16 9.5c-2.6-2-6.3-2.8-11-2.5v17c4.7-.3 8.4.5 11 2.5 2.6-2 6.3-2.8 11-2.5V7c-4.7-.3-8.4.5-11 2.5Z" />
      <path d="M16 9.5v17" />
      <path d="M19.5 13.5c1.6-.6 3.3-.9 4.5-1" stroke={accent} />
      <path d="M19.5 17.5c1.6-.6 3.3-.9 4.5-1" />
    </>
  ),
};
