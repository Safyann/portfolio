import { SITE } from '@/shared/config';
import { Section } from '@/shared/ui';

import styles from './Approach.module.scss';

type Principle = {
  title: string;
  text: string;
  uncensored: { title: string; text: string };
  link?: { href: string; label: string };
};

const PRINCIPLES: readonly Principle[] = [
  {
    title: 'Архитектура до кода',
    text: 'Проектировала фронтенд Prinzip с разделением сайта и админ-панели и PWA для Imperial Tobacco целиком. Сначала структура и контракты с бэкендом, потом экраны.',
    uncensored: {
      title: 'Сначала договоримся, что вообще строим',
      text: 'Я сначала раскладываю фронтенд по частям и договариваюсь с бэкендом, какие данные откуда едут. Так спроектировала сайт и админку Prinzip и с нуля собрала архитектуру планшетной PWA для Imperial Tobacco.',
    },
  },
  {
    title: 'UI-kit и документация',
    text: 'Собирала UI-kit для Мосбиржи, Prinzip и «Мира Инструмента», документировала компоненты в Storybook, покрывала тестами на Jest.',
    uncensored: {
      title: 'Хватит верстать одну и ту же кнопку',
      text: 'Хочется один раз собрать компонент и потом спокойно переиспользовать его. Так и делала в UI-kit для Мосбиржи, Prinzip и «Мира Инструмента». Примеры складывала в Storybook, поведение проверяла на Jest.',
    },
    link: { href: SITE.storybookPath, label: 'Storybook этого сайта' },
  },
  {
    title: 'Производительность',
    text: 'Оптимизировала запросы и рендеринг на клиенте и в SSR: у Prinzip TTFB ~6 мс, полный ответ ~14 мс. Делала SSR и SEO на Next.js.',
    uncensored: {
      title: 'Бесит смотреть на спиннер',
      text: 'Копаюсь в запросах и рендере и на сервере, и в браузере. У Prinzip первый байт приходил примерно за 6 мс, полный ответ — за 14 мс. На проектах с Next.js занималась и SSR, и поисковой оптимизацией.',
    },
  },
  {
    title: 'Code review и наставничество',
    text: 'В The Head оценивала задачи и проводила code review, в том числе в команде Sminex из примерно 10 фронтенд-разработчиков. В 2022–2023 была наставником в HTML Academy: проверила 355 пулл-реквестов 50 студентов на курсах по HTML/CSS и JavaScript.',
    uncensored: {
      title: 'Ревью, после которого понятно, что чинить',
      text: 'У Sminex было около десяти фронтендеров. В The Head я оценивала задачи и смотрела, что прилетает на ревью. В HTML Academy пулл-реквестов было до хрена: 355 на 50 студентов, от вёрстки до JavaScript.',
    },
    link: { href: SITE.mentoringUrl, label: 'Ревью на GitHub' },
  },
  {
    title: 'Опыт тимлида',
    text: 'В kokoc.tech руководила командой из 12 человек: планировала спринты, участвовала в найме, онбординге и обучении. В The Head совмещала руководство группой с разработкой: около 80% времени писала код и отвечала за архитектуру и ключевые модули.',
    uncensored: {
      title: 'Тимлид, который всё ещё пишет код',
      text: 'В kokoc.tech вела 12 человек: планировала спринты, помогала нанимать и вводить новичков в курс дела. В The Head около 80% времени всё ещё писала код и отвечала за архитектуру и ключевые модули.',
    },
  },
  {
    title: 'CI/CD и AI-инструменты',
    text: 'Пишу пайплайны на GitLab Runner, деплой через Kubernetes / ArgoCD. В работе использую AI-assisted разработку — Claude Code и Codex.',
    uncensored: {
      title: 'От коммита до прода',
      text: 'Пайплайны пишу на GitLab Runner, выкатываю через Kubernetes и ArgoCD. В разработке подключаю Claude Code и Codex, чтобы помогали с кодом.',
    },
  },
];

export function Approach({ uncensored = false }: { uncensored?: boolean }) {
  return (
    <Section
      id="approach"
      title={uncensored ? 'Как я разгребаю сложные задачи' : 'Как я работаю'}
      lead={uncensored ? 'Чтобы потом не охреневать на проде, главные вопросы разбираю до релиза.' : undefined}
    >
      <ul className={styles.grid}>
        {PRINCIPLES.map((principle) => {
          const { title, text } = uncensored ? principle.uncensored : principle;

          return (
            <li key={principle.title} className="reveal" suppressHydrationWarning>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.text}>{text}</p>
              {principle.link && (
                <a className={styles.link} href={principle.link.href}>
                  {principle.link.label} <span aria-hidden="true">→</span>
                </a>
              )}
            </li>
          );
        })}
      </ul>
      <section className={styles.reviewExample} aria-labelledby="mentoring-example-title">
        <h3 id="mentoring-example-title" className={styles.title}>
          Пример ревью в HTML Academy
        </h3>
        <p>
          В учебном проекте «Глейси» список популярных товаров был однострочным flex-контейнером. На ревью я предложила
          разрешить перенос карточек, чтобы они могли занять следующую строку, если не помещаются. В итоговой версии
          автор добавил <code>flex-wrap: wrap</code> для этого списка.
        </p>
        <a
          className={styles.link}
          href="https://github.com/htmlacademy-htmlcss/2217509-gllacy-35/pull/5#discussion_r1019302088"
        >
          Комментарий на ревью <span aria-hidden="true">↗</span>
        </a>
        <a
          className={styles.link}
          href="https://github.com/htmlacademy-htmlcss/2217509-gllacy-35/blob/301f82ac22e8e6f8b8d8acd9a31b8d704c6971ed/styles/styles.css"
        >
          CSS после слияния <span aria-hidden="true">↗</span>
        </a>
      </section>
    </Section>
  );
}
