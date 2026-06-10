export default function ProductDetailLoading() {
  return (
    <main className="min-h-screen pt-24">
      <div className="container mx-auto max-w-[1280px] px-4 py-16 lg:px-8">
        <div className="mb-8 h-6 w-48 animate-pulse rounded-lg bg-card" />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="aspect-square animate-pulse rounded-3xl border border-border bg-card" />
          <div className="space-y-6">
            <div className="h-40 animate-pulse rounded-3xl bg-card" />
            <div className="h-40 animate-pulse rounded-3xl bg-card" />
            <div className="h-64 animate-pulse rounded-3xl bg-card" />
          </div>
        </div>
      </div>
    </main>
  );
}
