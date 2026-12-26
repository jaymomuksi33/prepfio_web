import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import '../../styles/teas.css';
import '../../styles/exam.css';
import '../../styles/extras.css';
import '../../styles/fonts.css';

interface PageShellProps {
  readonly crumb: string;
  readonly title: string;
  readonly accent: string;
  readonly lead: string;
  readonly actions: ReactNode;
  readonly closing: { readonly title: ReactNode; readonly text: string; readonly action: ReactNode };
  readonly children: ReactNode;
}

/** The frame every page of the design shares: the opening with its picture, the sections, and the closing call. */
export function PageShell({ crumb, title, accent, lead, actions, closing, children }: PageShellProps) {
  return (
    <div className="pfd-exam">
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <nav className="crumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / {crumb}
            </nav>
            <h1>
              {title}
              <br />
              <span>{accent}</span>
            </h1>
            <p>{lead}</p>
            <div className="actions">{actions}</div>
          </div>
          <div className="hero-visual">
            <Image className="hero-photo" src="/images/design/student-cutout.webp" alt="Smiling nursing student in blue scrubs holding a tablet" width={640} height={780} loading="eager" fetchPriority="high" sizes="(max-width: 850px) 80vw, 480px" />
          </div>
        </div>
      </section>
      {children}
      <section className="final">
        <div className="wrap final-grid">
          <Image className="final-art" src="/images/design/mountain.webp" alt="" width={145} height={105} />
          <div>
            <h2>{closing.title}</h2>
            <p>{closing.text}</p>
          </div>
          {closing.action}
        </div>
      </section>
    </div>
  );
}

/** A section heading of the design. */
export function Heading({ title, text }: { title: string; text?: string }) {
  return (
    <div className="heading">
      <h2><span className="brand-underline">{title}</span></h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}
