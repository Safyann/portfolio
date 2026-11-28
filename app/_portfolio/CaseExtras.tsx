import { ButtonLink } from '@/shared/ui';

import styles from './CaseArticle.module.scss';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const videoPath = `${basePath}/cases/tropa-walkthrough.webm`;

export function SminexPickerBreakdown() {
  return (
    <section className={styles.block} aria-labelledby="picker-breakdown-title">
      <h2 id="picker-breakdown-title" className={styles.heading}>
        Разбор решения: как сохранить подборку квартир в ссылке
      </h2>
      <div className={styles.extraCopy}>
        <p>
          На сайте Sminex я дорабатывала выборщик по цене, площади, этажу, планировке, проекту и сроку сдачи. Для
          портфолио я собрала отдельное демо на вымышленных данных и разобрала одно решение из этой реализации.
        </p>
        <ol className={styles.steps} aria-label="Путь от фильтров до списка квартир">
          <li>Посетитель меняет фильтр</li>
          <li>Выбор записывается в URL</li>
          <li>Фильтры читаются из URL, список пересчитывается</li>
        </ol>
        <p>
          URL хранит выбранные фильтры. Ссылку можно отправить, а после перезагрузки откроется та же подборка. Вызов{' '}
          <code>replaceState</code> обновляет адрес без отдельной записи в истории на каждое изменение поля.
        </p>
        <p>
          Парсер отбрасывает неизвестные проекты и планировки. Если «от» больше «до», для расчёта границы меняются
          местами, а в полях и URL остаются введённые значения. Так поля не перескакивают во время набора.
        </p>
        <div className={styles.actions}>
          <ButtonLink href="/demo/picker/?rooms=1,2&price_max=60" variant="primary">
            Открыть пример с фильтрами
          </ButtonLink>
          <ButtonLink href="/demo/#source-code">Посмотреть код</ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function TropaWalkthrough() {
  return (
    <section className={styles.block} aria-labelledby="tropa-walkthrough-title">
      <h2 id="tropa-walkthrough-title" className={styles.heading}>
        От карты до первого костра
      </h2>
      <figure className={styles.walkthrough}>
        <video
          controls
          playsInline
          preload="none"
          poster={`${basePath}/cases/tropa-walkthrough.jpg`}
          aria-labelledby="tropa-walkthrough-title"
          aria-describedby="tropa-walkthrough-caption"
        >
          <source src={videoPath} type="video/webm" />
          <a href={videoPath}>Скачать видео</a>
        </video>
        <figcaption id="tropa-walkthrough-caption" className={styles.note}>
          Видео без звука. На карте открываю занятие, записываю вес и повторы, сохраняю тренировку и возвращаюсь к
          зажжённому костру. На карте уже доступна следующая остановка.
        </figcaption>
      </figure>
    </section>
  );
}
