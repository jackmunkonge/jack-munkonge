import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

type Props = BlockProps<"comparisonPanels"> | BlockProps<"comparisonTable">;

function Excluded({ block }: Props) {
  if (!block.excluded?.length) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <p className="label mr-2 text-text-muted">{block.excludedLabel || "Not in v1"}</p>
      {block.excluded.map((item, index) => (
        <span key={item.id ?? index} className="label border border-border-strong px-4 py-2.5">
          {item.text}
        </span>
      ))}
    </div>
  );
}

/** Row by row: a topic, what it is now, and what it becomes. */
export function ComparisonTableScroll(props: BlockProps<"comparisonTable">) {
  const { block } = props;
  const beforeLabel = block.beforeLabel || "Before";
  const afterLabel = block.afterLabel || "After";
  return (
    <section className="page-x section-y flex flex-col gap-12 border-t border-border-default">
      <RevealLines className="font-display text-section max-w-[18em] text-balance wrap-break-word">{block.lead}</RevealLines>
      <FadeUp>
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="label">
              <th scope="col" className="hidden pb-3 font-normal md:table-cell md:w-[28%]">
                <span className="sr-only">Topic</span>
              </th>
              <th scope="col" className="hidden pb-3 font-normal text-text-muted md:table-cell">
                {beforeLabel}
              </th>
              <th scope="col" className="hidden pb-3 font-normal text-text-accent md:table-cell">
                {afterLabel}
              </th>
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, index) => (
              <tr key={row.id ?? index} className="block border-t border-border-default py-6 md:table-row md:py-0">
                <th scope="row" className="block pb-3 text-left font-display text-title font-normal wrap-break-word md:table-cell md:py-7 md:pr-8 md:align-top">
                  {row.topic}
                </th>
                <td className="block pb-3 whitespace-pre-line text-text-muted md:table-cell md:py-7 md:pr-8 md:align-top">
                  <span className="label mb-1 block md:hidden">{beforeLabel}</span>
                  {row.before}
                </td>
                <td className="block whitespace-pre-line md:table-cell md:py-7 md:align-top">
                  <span className="label mb-1 block text-text-accent md:hidden">{afterLabel}</span>
                  {row.after}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </FadeUp>
      <Excluded {...props} />
    </section>
  );
}

/** Before and after side by side: a plain panel against an accent one. */
export function ComparisonPanelsScroll(props: BlockProps<"comparisonPanels">) {
  const { block } = props;
  const beforeLabel = block.beforeLabel || "Before";
  const afterLabel = block.afterLabel || "After";
  const column = (label: string, side: "before" | "after") => (
    <div data-theme={side === "after" ? "lilac" : undefined} className={`flex flex-col gap-8 p-8 md:p-12 ${side === "after" ? "bg-bg-canvas" : "bg-bg-surface"}`}>
      <h3 className={`font-display text-section ${side === "before" ? "text-text-muted" : ""}`}>{label}</h3>
      <ul className="border-b border-border-default">
        {block.rows.map((row, index) => (
          <li key={row.id ?? index} className={`whitespace-pre-line border-t border-border-default py-4 ${side === "before" ? "text-text-muted" : ""}`}>
            {row[side]}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <section className="page-x section-y flex flex-col gap-12 border-t border-border-default">
      <RevealLines className="font-display text-section max-w-[18em] text-balance wrap-break-word">{block.lead}</RevealLines>
      <FadeUp>
        <div className="grid md:grid-cols-2">
          {column(beforeLabel, "before")}
          {column(afterLabel, "after")}
        </div>
      </FadeUp>
      <Excluded {...props} />
    </section>
  );
}
