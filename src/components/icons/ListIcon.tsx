import type { SVGProps } from 'react';

export default function ListIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true" {...props}>
      <circle cx="2.5" cy="3.5" r="1.5" />
      <circle cx="2.5" cy="8" r="1.5" />
      <circle cx="2.5" cy="12.5" r="1.5" />
      <rect x="5.5" y="2.5" width="9" height="2" rx="1" />
      <rect x="5.5" y="7" width="9" height="2" rx="1" />
      <rect x="5.5" y="11.5" width="9" height="2" rx="1" />
    </svg>
  );
}
