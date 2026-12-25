import Link from "next/link";

export default function NotFound() {
  return (
    <main className="w-full px-4 pb-16 pt-8" aria-labelledby="not-found-title">
      <nav className="paragraph mb-8 flex items-center gap-2" aria-label="Breadcrumb">
        <Link className="text-button underline-offset-4 hover:underline" href="/">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Page not found</span>
      </nav>

      <section className="mx-auto flex max-w-2xl flex-col items-center py-10 text-center sm:py-16">
        <svg
          viewBox="0 0 440 150"
          role="img"
          aria-label="A quiet mountain landscape illustration"
          className="mb-6 h-auto w-full max-w-sm"
        >
          <circle cx="339" cy="42" r="23" fill="#E9E5DC" />
          <path
            d="M10 128 115 45l66 56 60-74 100 101 40-48 49 48"
            fill="none"
            stroke="#185C57"
            strokeWidth="3"
          />
          <path
            d="M15 130h410M48 143h340"
            fill="none"
            stroke="#A8A89F"
            strokeWidth="2"
          />
          <path
            d="m215 82 26-55 25 36"
            fill="none"
            stroke="#A34F3F"
            strokeWidth="3"
          />
        </svg>

        <p
          aria-hidden="true"
          className="font-display text-7xl leading-none tracking-tight text-button sm:text-8xl"
        >
          404
        </p>
        <h1 id="not-found-title" className="head-2 mt-4 mb-4">
          We can’t find that page
        </h1>
        <p className="paragraph mx-auto mb-8 max-w-xl text-lg">
          The page may have moved, or the address might be incomplete. Let’s find
          another story to explore.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link className="button" href="/">
            Back to Home
          </Link>
          <Link className="button-outline" href="/places">
            Explore Places
          </Link>
        </div>
      </section>
    </main>
  );
}
