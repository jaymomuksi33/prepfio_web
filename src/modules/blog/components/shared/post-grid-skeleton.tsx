/**
 * `PostGridSkeleton` — placeholder grid shown while a paginated post page
 * streams in behind a `<Suspense>` boundary.
 *
 * Mirrors `PostGrid`'s column layout so swapping the skeleton for real cards
 * causes no layout shift. Purely presentational; renders no data.
 *
 * @example
 *   <Suspense fallback={<PostGridSkeleton columns={3} />}>…</Suspense>
 */
export function PostGridSkeleton({
  columns = 3,
  count = 6,
}: {
  readonly columns?: 2 | 3;
  readonly count?: number;
}) {
  return (
    <ul
      aria-hidden="true"
      className={
        columns === 2
          ? 'grid gap-7 md:grid-cols-2'
          : 'grid gap-7 md:grid-cols-2 lg:grid-cols-3'
      }
    >
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="flex flex-col gap-4">
          <div className="aspect-[16/10] animate-pulse rounded-2xl bg-border/40" />
          <div className="h-3 w-24 animate-pulse rounded-full bg-border/40" />
          <div className="h-5 w-full animate-pulse rounded-full bg-border/40" />
          <div className="h-5 w-2/3 animate-pulse rounded-full bg-border/40" />
        </li>
      ))}
    </ul>
  );
}
