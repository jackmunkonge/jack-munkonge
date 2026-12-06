import Link from "next/link";
import { Icon } from "../Icon";

export function NotFoundMessage() {
  return (
    <div className="page-x section-y flex min-h-[70dvh] flex-col items-start justify-center gap-8">
      <p className="label text-text-accent">404</p>
      <h1 className="font-display text-display text-balance md:max-w-[12em]">There is nothing at this address.</h1>
      <p className="max-w-[28em] text-lead text-text-muted">The link may be mistyped, or a proposal may have expired. Proposals are only open while they are live.</p>
      <Link href="/" className="btn btn-link">
        Back to the homepage <Icon name="arrow-right" />
      </Link>
    </div>
  );
}
