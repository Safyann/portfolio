import type { ReactNode } from 'react';

export default function UncensoredLayout({ children }: { children: ReactNode }) {
  return <div data-portfolio-edition="uncensored">{children}</div>;
}
