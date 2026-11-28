import type { Metadata } from 'next';
import Link from 'next/link';

import { SITE } from '@/shared/config';
import { Section } from '@/shared/ui';

import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Демо',
  description:
    'Живые демо на вымышленных данных: подбор квартир, таблица сделок с виртуализацией и конструктор страниц.',
  alternates: { canonical: '/demo/' },
};

const DEMOS = [
  {
    href: '/demo/picker/',
    title: 'Подбор квартир',
    text: 'Фильтры по комнатам, цене, площади и этажу, сортировка, состояние в URL. Как выборщик на сайте Sminex.',
  },
  {
    href: '/demo/trades/',
    title: 'Таблица сделок',
    text: '50 000 строк с виртуализацией, сортировка, поиск и поток новых сделок. Как таблицы в кабинете Мосбиржи.',
  },
  {
    href: '/demo/builder/',
    title: 'Конструктор страниц',
    text: 'Блоки из палитры, перетаскивание мышью и с клавиатуры, редактор полей, JSON-конфигурация. Как в админке Sminex.',
  },
] as const;

const sourceRevision = '198bade5526d5c595e1cd556269f305305e6e143';

const SOURCE_EXAMPLES = [
  {
    path: 'apartment-picker/lib/use-url-filters.ts#L11-L28',
    title: 'Фильтры из URL',
    description: 'Как читаю фильтры из адреса и обновляю его без записи в историю на каждое изменение.',
  },
  {
    path: 'trades-table/lib/virtual-window.ts#L19',
    title: 'Виртуализация таблицы',
    description: 'Как по высоте строк и позиции прокрутки вычисляю, какие строки рисовать в DOM.',
  },
  {
    path: 'page-builder/lib/page.ts#L138',
    title: 'Восстановление черновика',
    description: 'Как проверяю сохранённые блоки и отклоняю повреждённые черновики перед восстановлением.',
  },
] as const;

export default function DemoIndexPage() {
  return (
    <>
      <Section
        id="demo"
        title="Демо"
        lead="Свои реализации задач из коммерческих проектов. Код открыт, данные вымышленные."
        headingLevel="h1"
      >
        <ul className={styles.list}>
          {DEMOS.map((demo) => (
            <li key={demo.href} className={`${styles.item} reveal`} suppressHydrationWarning>
              <h2 className={styles.title}>
                <Link href={demo.href} className={styles.link}>
                  {demo.title} →
                </Link>
              </h2>
              <p>{demo.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="source-code" title="Что посмотреть в коде" tone="surface">
        <ul className={styles.sourceList}>
          {SOURCE_EXAMPLES.map(({ path, title, description }) => (
            <li key={path}>
              <h3 className={styles.title}>
                <a href={`${SITE.sourceUrl}/blob/${sourceRevision}/src/features/${path}`}>{title} на GitHub</a>
              </h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
