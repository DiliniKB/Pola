export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-page-title font-bold">Pola</h1>
      <p className="text-muted">A simple online shop for Sri Lanka. Coming soon.</p>
      <div className="flex flex-wrap justify-center gap-2.5">
        <span className="rounded-full bg-green-light px-2.5 py-0.5 text-tag font-semibold text-green-dark">
          ✓ Verified maker
        </span>
        <span className="rounded-full bg-saffron-light px-2.5 py-0.5 text-tag font-semibold text-saffron-ink">
          Year-end deals
        </span>
      </div>
    </main>
  );
}
