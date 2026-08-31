// src/components/icons.tsx

import type { ReactElement, SVGProps } from 'react';

export type IconComponent = (props: SVGProps<SVGSVGElement>) => ReactElement;

const baseProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export const Cloud: IconComponent = (props) => (
  <svg {...baseProps} {...props}>
    <path d="M17.5 19a4.5 4.5 0 0 0 0-9h-1.26A8 8 0 1 0 4 16.5" />
    <path d="M17.5 19H8" />
  </svg>
);

export const Shield: IconComponent = (props) => (
  <svg {...baseProps} {...props}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
  </svg>
);

export const BarChart3: IconComponent = (props) => (
  <svg {...baseProps} {...props}>
    <path d="M3 3v18h18" />
    <path d="M18 17V9" />
    <path d="M13 17V5" />
    <path d="M8 17v-3" />
  </svg>
);

export const Code2: IconComponent = (props) => (
  <svg {...baseProps} {...props}>
    <path d="m18 16 4-4-4-4" />
    <path d="m6 8-4 4 4 4" />
    <path d="m14.5 4-5 16" />
  </svg>
);

export const Lightbulb: IconComponent = (props) => (
  <svg {...baseProps} {...props}>
    <path d="M9 18h6" />
    <path d="M10 22h4" />
    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8a4.65 4.65 0 0 0 1.5 3.5c.76.76 1.23 1.52 1.41 2.5" />
  </svg>
);

export const Network: IconComponent = (props) => (
  <svg {...baseProps} {...props}>
    <rect x="9" y="2" width="6" height="6" rx="1" />
    <rect x="2" y="16" width="6" height="6" rx="1" />
    <rect x="16" y="16" width="6" height="6" rx="1" />
    <path d="M12 8v4" />
    <path d="M5 16v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2" />
  </svg>
);

export const Infrastructure: IconComponent = (props) => (
  <svg {...baseProps} {...props}>
    <rect x="3" y="4" width="18" height="5" rx="1" />
    <rect x="3" y="14" width="18" height="5" rx="1" />
    <path d="M7 6.5h.01" />
    <path d="M7 16.5h.01" />
  </svg>
);

export const Drone: IconComponent = (props) => (
  <svg {...baseProps} {...props}>
    <circle cx="12" cy="12" r="2.5" />
    <path d="M9.5 9.5 5 5M14.5 9.5 19 5M9.5 14.5 5 19M14.5 14.5 19 19" />
    <circle cx="5" cy="5" r="2" />
    <circle cx="19" cy="5" r="2" />
    <circle cx="5" cy="19" r="2" />
    <circle cx="19" cy="19" r="2" />
  </svg>
);