import Link from 'next/link';
import { Button } from '@/modules/core/components/ui/button';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container max-w-2xl text-center">
        <span className="eyebrow">404 · Page not found</span>
        <h1 className="display-h1 mt-6">
          We couldn&apos;t find <span className="display-accent">that page.</span>
        </h1>
        <p className="lead mx-auto mt-5 text-center">
          The link you followed may be broken, or the page may have moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="primary" size="md">
            <Link href="/">Back to home</Link>
          </Button>
          <Button asChild variant="ghost" size="md">
            <Link href="/blog">Read the blog</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
