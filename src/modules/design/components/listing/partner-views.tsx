import type { AffiliatesPage, ForSchoolsPage } from '@/modules/pages/types';
import { Heading, PageShell } from './page-shell';

interface Card {
  readonly title: string;
  readonly body: string;
}

function Cards({ id, title, text, cards }: { id?: string; title?: string; text?: string; cards: readonly Card[] }) {
  return (
    <section id={id} className="section wrap">
      {title ? <Heading title={title} text={text} /> : null}
      {cards.map((card) => (
        <article className="subtopic" key={card.title}>
          <h3>{card.title}</h3>
          <p>{card.body}</p>
        </article>
      ))}
    </section>
  );
}

function Actions({ links }: { links: ReadonlyArray<{ href: string; label: string }> }) {
  return links.map((link, index) => (
    <a key={link.label} className={index === 0 ? 'btn' : 'btn secondary'} href={link.href}>{link.label}</a>
  ));
}

// The CMS statistics of these pages are not shown: figures appear only where marketing has entered them as proof.
export function SchoolsView({ page }: { page: ForSchoolsPage }) {
  const { hero, valueProps, process, trust, contact } = page;

  return (
    <PageShell
      crumb="For schools"
      title={hero.h1}
      accent={hero.h1Accent}
      lead={hero.lead}
      actions={<Actions links={[{ href: hero.primaryHref, label: hero.primaryLabel }, { href: hero.secondaryHref, label: hero.secondaryLabel }]} />}
      closing={{
        title: `${contact.headline} ${contact.headlineAccent}`,
        text: contact.body,
        action: <a id="contact" className="btn yellow" href={contact.emailHref}>{contact.emailLabel}</a>,
      }}
    >
      <Cards title={`${valueProps.headline} ${valueProps.headlineAccent}`} cards={valueProps.items} />
      <Cards id="pilot" title={`${process.headline} ${process.headlineAccent}`} text={process.lead} cards={process.steps} />
      <Cards cards={trust.items} />
    </PageShell>
  );
}

export function AffiliatesView({ page }: { page: AffiliatesPage }) {
  const { hero, whoFor, how, fairPrint, final } = page;

  return (
    <PageShell
      crumb="Affiliates"
      title={hero.h1}
      accent={hero.h1Accent}
      lead={hero.lead}
      actions={<Actions links={[{ href: hero.primaryHref, label: hero.primaryLabel }, { href: hero.secondaryHref, label: hero.secondaryLabel }]} />}
      closing={{
        title: `${final.headline} ${final.headlineAccent}`,
        text: final.body,
        action: <a className="btn yellow" href={final.emailHref}>{final.emailLabel}</a>,
      }}
    >
      <Cards title={`${whoFor.headline} ${whoFor.headlineAccent}`} cards={whoFor.personas} />
      <Cards id="how-it-works" title={`${how.headline} ${how.headlineAccent}`} cards={how.steps} />
      <Cards title={fairPrint.heading} cards={fairPrint.items.map((item) => ({ title: item.bold, body: item.body }))} />
    </PageShell>
  );
}
