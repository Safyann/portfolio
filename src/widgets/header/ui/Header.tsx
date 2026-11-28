'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { getCasesPath, NAV_ITEMS, SITE, UNCENSORED_PATH } from '@/shared/config';
import { Container } from '@/shared/ui';

import styles from './Header.module.scss';

export function Header() {
  const pathname = usePathname();
  const normalizedPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const isUncensored = normalizedPath.startsWith(UNCENSORED_PATH);
  const homePath = isUncensored ? UNCENSORED_PATH : '/';
  const anchorBase = normalizedPath === homePath ? '' : homePath;
  const politePath = isUncensored ? `/${normalizedPath.slice(UNCENSORED_PATH.length)}` : normalizedPath;
  const switchingCase = politePath.startsWith(getCasesPath());
  const politeEdition = switchingCase ? politePath : '/';
  const uncensoredEdition = switchingCase ? `${UNCENSORED_PATH}${politePath.slice(1)}` : UNCENSORED_PATH;

  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link href={homePath} className={styles.logo} aria-label={`${SITE.name} — на главную`}>
          <span className={styles.logoFull}>{SITE.name}</span>
          <span className={styles.logoShort} aria-hidden="true">
            {SITE.shortName}
          </span>
        </Link>
        <nav className={styles.editions} aria-label="Версия портфолио">
          <Link href={politeEdition} className={styles.edition} aria-current={isUncensored ? undefined : 'true'}>
            Вежливо
          </Link>
          <Link
            href={uncensoredEdition}
            className={styles.edition}
            aria-current={isUncensored ? 'page' : undefined}
            prefetch={false}
          >
            С матом
          </Link>
        </nav>
        <nav className={styles.primaryNav} aria-label="Основная навигация">
          <ul className={styles.nav}>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href.startsWith('/#') ? `${anchorBase}${item.href.slice(1)}` : item.href}
                  className={styles.link}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {SITE.resumeUrl ? (
          // Файл, который рекрутер перешлёт нанимающему менеджеру, — всегда под рукой.
          <a className={styles.resume} href={SITE.resumeUrl} download>
            Резюме (PDF)
          </a>
        ) : null}
      </Container>
    </header>
  );
}
