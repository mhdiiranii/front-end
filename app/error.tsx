"use client";

import Link from "next/link";

type ErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function Error({ retry }: ErrorProps) {
  return (
    <main className="w-full px-4 py-14 sm:py-20" aria-labelledby="error-title">
      <nav className="paragraph mb-8 flex items-center gap-2" aria-label="Breadcrumb">
        <Link className="text-button underline-offset-4 hover:underline" href="/">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Temporary error</span>
      </nav>

      <section className="mx-auto max-w-3xl rounded-3xl border border-[#E9E5DC] bg-white px-6 py-12 text-center sm:px-12">
        <div
          aria-hidden="true"
          className="mx-auto mb-5 flex size-12 items-center justify-center rounded-full bg-[#E9E5DC] font-display text-2xl font-bold text-button"
        >
          !
        </div>

        <p className="paragraph mb-3 font-semibold text-button">
          This section needs another try
        </p>
        <h1 id="error-title" className="head-2 mb-4">
          Something went wrong
        </h1>
        <p className="paragraph mx-auto max-w-xl">
          We couldn’t load this part of Roam Iran. You can try again or return to
          the home page.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button className="button" type="button" onClick={retry}>
            Try again
          </button>
          <Link
            className="inline-flex items-center justify-center rounded-2xl border border-head px-6 py-4 font-sans text-head transition-colors hover:bg-head hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-button"
            href="/"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
