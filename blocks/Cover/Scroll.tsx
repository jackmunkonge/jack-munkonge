import { Icon } from "@/components/Icon";
import { RevealLines } from "@/components/motion/RevealLines";
import { Picture } from "@/components/site/Picture";
import { formatDate } from "@/lib/format";
import type { BlockProps } from "../types";

type CoverProps = BlockProps<"cover"> | BlockProps<"coverSplit"> | BlockProps<"coverCentred">;

function parts({ block, proposal }: CoverProps) {
  const logo = typeof block.logo === "object" ? block.logo : null;
  return {
    client: block.clientName || proposal.clientName,
    logo,
    subtitle: block.subtitle && <p className="text-lead text-text-muted">{block.subtitle}</p>,
    date: block.date ? formatDate(block.date) : "Proposal",
  };
}

export function CoverSplitScroll(props: BlockProps<"coverSplit">) {
  const { block } = props;
  const { client, logo, subtitle, date } = parts(props);
  const image = typeof block.image === "object" ? block.image : null;
  const mark = logo && <Picture media={logo} sizes="160px" className="h-24 w-auto object-contain object-left" />;
  return (
    <section className="grid min-h-svh md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)]">
      <div className="page-x flex flex-col justify-between gap-12 pt-10 pb-12 md:pr-16">
        {mark ?? <span />}
        <div className="flex flex-col gap-6">
          <p className="label text-text-accent">Prepared for {client}</p>
          <RevealLines as="h1" onLoad className="font-display text-display text-balance wrap-break-word">
            {block.title}
          </RevealLines>
          {subtitle}
        </div>
        <p className="label border-t border-border-default pt-5 text-text-muted">{date}</p>
      </div>
      {image && (
        <div className="aspect-4/5 overflow-hidden md:aspect-auto">
          <Picture media={image} sizes="(min-width: 768px) 45vw, 100vw" className="size-full object-cover" />
        </div>
      )}
    </section>
  );
}

export function CoverCentredScroll(props: BlockProps<"coverCentred">) {
  const { block } = props;
  const { client, logo, subtitle, date } = parts(props);
  return (
    <section data-theme="lilac" className="page-x flex min-h-svh flex-col items-center justify-center gap-8 bg-bg-canvas py-24 text-center">
      {logo && <Picture media={logo} sizes="200px" className="h-32 w-auto object-contain" />}
      <p className="label text-text-accent">Prepared for {client}</p>
      <RevealLines as="h1" onLoad className="max-w-[10em] font-display text-cover text-balance wrap-break-word">
        {block.title}
      </RevealLines>
      {subtitle}
      <p className="label text-text-muted">{date}</p>
    </section>
  );
}

export function CoverScroll(props: BlockProps<"cover">) {
  const { block } = props;
  const { client, logo, subtitle, date } = parts(props);
  const mark = logo && <Picture media={logo} sizes="160px" className="h-24 w-auto object-contain object-left" />;
  return (
    <section className="page-x flex min-h-svh flex-col justify-between gap-12 pt-10 pb-24">
      <div className="flex items-start justify-between gap-6">
        <p className="label text-text-muted">Prepared for {client}</p>
        {mark}
      </div>
      <div className="flex flex-col gap-8">
        <RevealLines as="h1" onLoad className="max-w-[9em] font-display text-cover text-balance wrap-break-word">
          {block.title}
        </RevealLines>
        {subtitle}
      </div>
      <div className="flex justify-between gap-6 border-t border-border-default pt-5">
        <p className="label text-text-muted">{date}</p>
        <p aria-hidden className="label flex items-center gap-2 text-text-muted">
          Scroll <Icon name="down" />
        </p>
      </div>
    </section>
  );
}
