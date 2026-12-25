"use client";

import Link from "next/link";

type ErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function Error({ retry }: ErrorProps) {
  return (
    <main className="w-full px-4 pb-16 pt-8" aria-labelledby="error-title">
      <nav className="paragraph mb-8 flex items-center gap-2" aria-label="Breadcrumb">
        <Link className="text-button underline-offset-4 hover:underline" href="/">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Temporary error</span>
      </nav>

      <section className="mx-auto max-w-3xl rounded-3xl border border-stone bg-white px-6 py-12 text-center sm:px-12">
        <div
          aria-hidden="true"
          className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full border-2 border-button font-display text-3xl font-bold text-button"
        >
          !
        </div>

        <p className="eyebrow mb-3">This section needs another try</p>
        <h1 id="error-title" className="head-2 mb-4">
          Something went wrong
        </h1>
        <p className="paragraph mx-auto max-w-xl">
          We couldn’t load this part of Roam Iran. You can try again or return to
          the home page.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button className="button" type="button" onClick={() => retry()}>
            Try again
          </button>
          <Link className="button-outline" href="/">
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
