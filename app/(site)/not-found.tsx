import Link from "next/link";

export default function SiteNotFound() {
  return (
    <article className="section-page py-20 text-center">
      <h1 className="mb-3 font-serif text-section text-plum">Page not found</h1>
      <p className="mb-6 text-copy text-body">
        The page you requested does not exist or may have moved.
      </p>
      <Link
        href="/"
        className="rounded-full bg-plum px-6 py-3 text-ui font-semibold text-white no-underline"
      >
        Back to home
      </Link>
    </article>
  );
}
