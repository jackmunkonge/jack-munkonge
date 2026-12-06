import type { Client } from "@/payload-types";
import { Icon } from "../Icon";

export function ClientList({ clients }: { clients: Client[] }) {
  return (
    <ul className="border-b border-border-default">
      {clients.map((client) => {
        const row = (
          <>
            <span className="font-display text-title transition-colors group-hover:text-text-accent">{client.name}</span>
            <span className="label flex items-center gap-7 text-text-muted">
              {client.sector}
              {client.url && <Icon name="up-right" size={20} />}
            </span>
          </>
        );
        const layout = "group flex min-h-16 flex-col justify-between gap-1 py-5 md:flex-row md:items-center md:gap-8 md:py-7";
        return (
          <li key={client.id} className="reveal border-t border-border-default">
            {client.url ? (
              <a href={client.url} target="_blank" rel="noopener noreferrer" className={layout}>
                {row}
              </a>
            ) : (
              <div className={layout}>{row}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
