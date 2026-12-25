"use client";

import "./globals.css";
import { fontVariables } from "./fonts";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function GlobalError({ retry }: GlobalErrorProps) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="bg-background text-head">
        <title>Site Error | Roam Iran</title>
        <main className="flex min-h-screen items-center justify-center px-4 py-10">
          <section className="w-full max-w-xl rounded-3xl border border-stone bg-white px-6 py-12 text-center sm:px-12">
            <a
              href="/"
              className="mb-8 inline-flex items-center gap-2 font-display text-2xl font-bold text-head"
            >
              Roam Iran
            </a>
            <div
              aria-hidden="true"
              className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full border-2 border-button font-display text-3xl font-bold text-button"
            >
              !
            </div>
            <p className="eyebrow mb-3">Site recovery</p>
            <h1 className="head-2 mb-4">We’re having trouble opening the site</h1>
            <p className="paragraph mx-auto mb-8 max-w-md text-lg">
              A site-wide error interrupted this page. Please try loading it
              again, or return to Roam Iran.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button className="button" type="button" onClick={() => retry()}>
                Try again
              </button>
              <a className="button-outline" href="/">
                Return Home
              </a>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
