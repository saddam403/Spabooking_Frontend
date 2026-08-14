'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/**
 * Toggles the marketing chrome (header, footer, chat widget) off for the
 * admin area, which brings its own shell. Header/footer arrive as slots so
 * they can stay server components.
 */
export default function SiteChrome({
  header,
  footer,
  chatWidget,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  chatWidget: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  if (isAdmin) {
    return <main className="flex-1">{children}</main>;
  }

  return (
    <>
      {header}
      <main className="flex-1">{children}</main>
      {footer}
      {chatWidget}
    </>
  );
}
