import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow is-bare font-[family-name:var(--font-mono)] text-faint">
        Error 404
      </p>
      <h1 className="display-hero mt-5 text-bone">
        Off the <span className="ember-text">map</span>
      </h1>
      <p className="lead mt-5 max-w-md">
        This guide is not part of the current tattoo decision library.
      </p>
      <Link href="/" className="btn btn-ember mt-9">
        Back to start
      </Link>
    </main>
  );
}
