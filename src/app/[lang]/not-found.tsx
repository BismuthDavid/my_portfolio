import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <p className="ltr font-mono text-sm text-signal-400">404</p>
        <h1 className="mt-3 text-3xl font-bold text-ink-100">
          העמוד לא נמצא <span className="text-ink-400">·</span> <span lang="en">Page not found</span>
        </h1>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/he" className="rounded-full bg-signal-500 px-5 py-2.5 font-semibold text-ink-950">לדף הבית</Link>
          <Link href="/en" lang="en" className="rounded-full border border-white/15 px-5 py-2.5 text-ink-100">Home</Link>
        </div>
      </div>
    </main>
  );
}
