export default function ProductsLoading() {
  return (
    <main className="min-h-screen pt-24">
      <div className="container mx-auto max-w-[1280px] px-4 py-24 lg:px-8">
        <div className="mx-auto mb-16 h-36 max-w-2xl animate-pulse rounded-3xl bg-card" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="overflow-hidden rounded-3xl border border-border bg-card">
              <div className="aspect-square animate-pulse bg-secondary" />
              <div className="space-y-4 p-5">
                <div className="h-5 animate-pulse rounded-lg bg-secondary" />
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-16 animate-pulse rounded-xl bg-secondary" />
                  <div className="h-16 animate-pulse rounded-xl bg-secondary" />
                </div>
                <div className="h-10 animate-pulse rounded-xl bg-secondary" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
