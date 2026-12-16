'use client'

import Link from 'next/link'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-[60vh] bg-ink px-8 py-24">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-center gap-6">
        <h1 className="font-heading text-3xl uppercase text-white md:text-5xl">
          Something went <span className="text-volt">wrong.</span>
        </h1>
        <p className="max-w-md text-soft">
          We couldn&apos;t load this page. This is on our side, so please try again in a moment.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="cursor-pointer bg-violet px-6 py-3 font-heading uppercase tracking-wider text-white hover:bg-violet-deep"
          >
            Try again
          </button>
          <Link
            href="/"
            className="bg-white/15 px-6 py-3 font-heading uppercase tracking-wider text-white hover:bg-white/25"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}