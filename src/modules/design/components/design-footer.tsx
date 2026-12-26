import Link from 'next/link';
import type { FooterColumn } from '../lib/footer-links';
import '../styles/base.css';
import '../styles/fonts.css';

export function DesignFooter({ columns, year }: { columns: readonly FooterColumn[]; year: string }) {
  return (
    <div className="pfd">
      <footer className="footer" id="footer">
        <div className="shell footer-grid">
          <div>
            <Link className="logo" href="/" aria-label="PrepFio home">
              Prep<b>Fio</b>
              <small>Figure It Out™</small>
            </Link>
            <p>A complete nursing exam preparation academy built around understanding, practice, and reasoning.</p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h2>{column.title}</h2>
              {column.links.map((link) => (
                <Link key={link.label} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="shell footer-bottom">
          <span>© {year} PrepFio</span>
          <span>ATI and HESI are trademarks of their respective owners. PrepFio is independent.</span>
        </div>
      </footer>
    </div>
  );
}
