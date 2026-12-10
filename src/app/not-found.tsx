import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center px-6 py-32">
      <div className="max-w-md w-full bg-white border border-[#EAE5DC] rounded-3xl p-8 sm:p-10 text-center shadow-sm">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-terracotta)] block mb-2">
          404
        </span>
        <h1 className="font-display text-3xl font-bold text-[#1C1A17] mb-3">
          Page Not Found
        </h1>
        <p className="text-sm text-[#5C564B] leading-relaxed mb-6">
          The requested page or project could not be found.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 text-xs font-semibold tracking-wider uppercase text-white bg-[#1C1A17] hover:bg-[var(--color-terracotta)] rounded-full transition-colors"
        >
          Return Home
        </Link>
      </div>
    </section>
  );
}
