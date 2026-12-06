import { formatMoney, total } from "@/lib/format";
import type { BlockProps } from "../types";

/** Deliberately still: nothing should perform around the numbers. */
export function InvestmentScroll({ block }: BlockProps<"investment">) {
  return (
    <section className="page-x section-y grid gap-12 border-t border-border-default md:grid-cols-12 md:gap-8">
      <h2 className="font-display text-section text-balance wrap-break-word md:col-span-4">{block.heading}</h2>
      <div className="md:col-span-7 md:col-start-6">
        <table className="w-full border-collapse text-left">
          <thead className="sr-only">
            <tr>
              <th scope="col">Item</th>
              <th scope="col">Amount</th>
            </tr>
          </thead>
          <tbody>
            {block.items.map((item, index) => (
              <tr key={item.id ?? index} className="border-t border-border-default align-baseline">
                <th scope="row" className="py-5 pr-4 font-display text-index wrap-anywhere">
                  {item.label}
                  {item.description && <span className="mt-1 block font-sans text-sm font-normal text-text-muted">{item.description}</span>}
                </th>
                <td className="py-5 text-right whitespace-nowrap tabular-nums">{formatMoney(item.amount, block.currency)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-y border-border-focus align-baseline">
              <th scope="row" className="label py-6 pr-4 font-normal">
                Total
              </th>
              <td className="py-6 text-right font-display text-title whitespace-nowrap tabular-nums">{formatMoney(total(block.items), block.currency)}</td>
            </tr>
          </tfoot>
        </table>
        {block.note && <p className="mt-5 max-w-prose whitespace-pre-line text-sm text-text-muted">{block.note}</p>}
      </div>
    </section>
  );
}
