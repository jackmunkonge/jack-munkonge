import Link from "next/link";

export function NotFoundMessage() {
  return (
    <div className="page-x section-y flex min-h-[60dvh] flex-col items-start justify-center gap-6">
      <p className="label text-text-muted">404</p>
      <h1 className="font-serif text-display text-balance">There is nothing at this address.</h1>
      <Link href="/" className="label flex min-h-11 items-center underline underline-offset-8">
        Back to the homepage
      </Link>
    </div>
  );
}
