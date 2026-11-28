import { Approach } from '@/widgets/approach';
import { FeaturedCases } from '@/widgets/cases-list';
import { Contacts } from '@/widgets/contacts';
import { Hero } from '@/widgets/hero';
import { SideProjects } from '@/widgets/side-projects';
import { Summary } from '@/widgets/summary';
import { TechStack } from '@/widgets/tech-stack';

export function PortfolioHome({ uncensored = false }: { uncensored?: boolean }) {
  return (
    <>
      <Hero uncensored={uncensored} />
      <Summary title={uncensored ? 'Что по опыту' : undefined} />
      <FeaturedCases
        uncensored={uncensored}
        title={uncensored ? 'Что я успела наворотить' : undefined}
        lead={uncensored ? 'Что за задача, где было до хрена работы и что именно я сделала.' : undefined}
      />
      <SideProjects
        title={uncensored ? 'Что ещё мы запилили' : undefined}
        lead={uncensored ? 'Здесь нас было несколько. Рассказываю, за что отвечала я.' : undefined}
      />
      <Approach uncensored={uncensored} />
      <TechStack title={uncensored ? 'Чем я всё это делаю' : undefined} />
      <Contacts title={uncensored ? 'Ну что, поговорим?' : undefined} />
    </>
  );
}
