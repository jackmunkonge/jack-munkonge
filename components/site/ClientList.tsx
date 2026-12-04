import type { Client } from "@/payload-types";

export function ClientList({ clients }: { clients: Client[] }) {
  return (
    <ul className="border-b border-border-default">
      {clients.map((client) => {
        const row = (
          <>
            <span className="font-serif text-title">{client.name}</span>
            {client.sector && <span className="label text-text-muted">{client.sector}</span>}
          </>
        );
        const layout = "flex min-h-16 flex-col justify-between gap-1 py-5 md:flex-row md:items-baseline md:gap-8";
        return (
          <li key={client.id} className="reveal border-t border-border-default">
            {client.url ? (
              <a href={client.url} target="_blank" rel="noopener noreferrer" className={`${layout} hover:text-text-muted`}>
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
