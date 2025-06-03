import type { SVGProps } from 'react';

export function NeighborlyLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Neighborly Logo"
      {...props}
    >
      <path d="M6 20V4H8L14 13V4H16V20H14L8 11V20H6Z" />
    </svg>
  );
}
