"use client";

import Link from "next/link";

export default function SiteError() {
  return (
    <article className="section-page py-20 text-center">
      <h1 className="mb-3 font-serif text-section text-plum">Something went wrong</h1>
      <p className="mb-6 text-copy text-body">
        Please try again, or return to the home page.
      </p>
      <Link
        href="/"
        className="rounded-full bg-plum px-6 py-3 text-ui font-semibold text-white no-underline"
      >
        Go to home
      </Link>
    </article>
  );
}
