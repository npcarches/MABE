// Small line icons for the contact channels. Decorative (aria-hidden); they take the text color.

const base = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

/** Chat bubble with a "Z", standing in for the Zalo mark. */
export const ZaloIcon = () => (
  <svg {...base}>
    <path d="M4 5h16v11H9l-4 3v-3H4z" />
    <path d="M9 8.5h5l-5 5h5" />
  </svg>
);

export const InstagramIcon = () => (
  <svg {...base}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
  </svg>
);

export const FacebookIcon = () => (
  <svg {...base}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
    <path d="M15.5 8H14a2 2 0 0 0-2 2v10.5M10 13h5" />
  </svg>
);

export const MailIcon = () => (
  <svg {...base}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);
