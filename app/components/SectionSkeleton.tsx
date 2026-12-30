// Blue-glass skeleton shown while a below-the-fold section's JS chunk
// loads. Mirrors the real section layout (heading + cards) so there is
// no layout shift when content swaps in. Shimmer is CSS-only and is
// disabled under prefers-reduced-motion (see globals.css).
export default function SectionSkeleton({
  variant = "cards",
  label,
}: {
  variant?: "cards" | "grid" | "form" | "footer";
  label: string;
}) {
  const bar = "skeleton-shimmer rounded-full";
  const card =
    "rounded-3xl border border-white/60 dark:border-white/10 bg-white/45 dark:bg-white/5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] p-6";
  return (
    <section aria-busy="true" aria-label={`Loading ${label}`} className="py-12 sm:py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className={`${bar} h-3 w-28 mb-4`} />
        <div className={`${bar} h-9 w-64 max-w-full mb-3`} />
        <div className={`${bar} h-4 w-96 max-w-full mb-12`} />
        {variant === "grid" ? (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className={`${card} !p-4 flex flex-col items-center gap-3`}>
                <div className={`${bar} h-10 w-10 !rounded-xl`} />
                <div className={`${bar} h-3 w-14`} />
              </div>
            ))}
          </div>
        ) : variant === "form" ? (
          <div className="grid md:grid-cols-5 gap-6">
            <div className={`${card} md:col-span-2 space-y-4`}>
              <div className={`${bar} h-5 w-32`} />
              <div className={`${bar} h-4 w-full`} />
              <div className={`${bar} h-4 w-4/5`} />
              <div className={`${bar} h-11 w-full !rounded-xl`} />
            </div>
            <div className={`${card} md:col-span-3 space-y-4`}>
              <div className={`${bar} h-11 w-full !rounded-xl`} />
              <div className={`${bar} h-11 w-full !rounded-xl`} />
              <div className={`${bar} h-28 w-full !rounded-xl`} />
              <div className={`${bar} h-11 w-36 !rounded-xl`} />
            </div>
          </div>
        ) : variant === "footer" ? (
          <div className="flex flex-col items-center gap-4">
            <div className={`${bar} h-10 w-10 !rounded-xl`} />
            <div className={`${bar} h-4 w-48`} />
            <div className={`${bar} h-3 w-64 max-w-full`} />
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className={`${card} space-y-4`}>
                <div className={`${bar} h-36 w-full !rounded-2xl`} />
                <div className={`${bar} h-5 w-3/4`} />
                <div className={`${bar} h-4 w-full`} />
                <div className={`${bar} h-4 w-2/3`} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
