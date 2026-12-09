import type { ReactNode } from "react";

type IconProps = {
  className?: string;
};

function Svg({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function IconManyDates({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="8" cy="8" r="3.25" />
      <circle cx="17" cy="9.5" r="2.5" />
      <path d="M3.5 19c.6-3 2.3-4.5 4.5-4.5s3.9 1.5 4.5 4.5" />
      <path d="M14.5 19c.4-2.2 1.6-3.3 3-3.3s2.6 1.1 3 3.3" />
    </Svg>
  );
}

export function IconFaceToFace({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M8 3.5H5.5a2 2 0 0 0-2 2V11a2 2 0 0 0 2 2H6l1 2.5 1-2.5h1" />
      <path d="M16 8.5h2.5a2 2 0 0 1 2 2V16a2 2 0 0 1-2 2H18l-1 2.5-1-2.5h-1" />
    </Svg>
  );
}

export function IconRelax({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 18c0-2.5 1.5-4.5 3.5-4.5S11 15.5 11 18" />
      <path d="M13 18c0-2.5 1.5-4.5 3.5-4.5S20 15.5 20 18" />
      <circle cx="9" cy="7" r="1" />
      <circle cx="15" cy="7" r="1" />
      <path d="M8 9.5c1.8 1.3 5.2 1.3 7 0" />
    </Svg>
  );
}

export function IconYouDecide({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 12.5l2.3 2.3L15.8 9.3" />
    </Svg>
  );
}

export function IconInstagram({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.75" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function IconWhatsApp({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M6.5 17.5 4.5 19.5l0.6-3A7.5 7.5 0 1 1 8.5 19l-2-1.5z" />
      <path d="M9 10c0 2.8 2.2 5 5 5" />
      <path d="M9 10c0-0.6 0.2-1 0.5-1.3M14 15c0.6 0 1-0.2 1.3-0.5" />
    </Svg>
  );
}

export function IconMail({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="M4 7l8 6 8-6" />
    </Svg>
  );
}
