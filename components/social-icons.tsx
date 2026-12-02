import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { width: 18, height: 18, viewBox: "0 0 24 24", "aria-hidden": true } as const;

export const icons: Record<string, (p: P) => React.ReactElement> = {
  Instagram: (p) => (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth={1.8} {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  YouTube: (p) => (
    <svg {...base} fill="currentColor" {...p}>
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15.1V8.9l5.7 3.1-5.7 3.1Z" />
    </svg>
  ),
  Facebook: (p) => (
    <svg {...base} fill="currentColor" {...p}>
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" />
    </svg>
  ),
  X: (p) => (
    <svg {...base} fill="currentColor" {...p}>
      <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.3 4.7H5.5l11.2 14.5Z" />
    </svg>
  ),
  Threads: (p) => (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" {...p}>
      <path d="M17.5 8.6C16.6 5.9 14.6 4.5 12 4.5c-4 0-6.5 2.9-6.5 7.5s2.5 7.5 6.5 7.5c3.3 0 5.6-1.8 5.6-4.5 0-2.4-1.9-3.8-4.6-3.8-2.2 0-3.6 1.1-3.6 2.6 0 1.4 1.2 2.3 2.8 2.3 2.4 0 3.6-1.9 3.6-5.2" />
    </svg>
  ),
};
