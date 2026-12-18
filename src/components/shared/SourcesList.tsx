import type { Source } from "@/lib/content/sources";
import { CONTENT_UPDATED_AT, CONTENT_UPDATED_LABEL } from "@/lib/content/sources";

interface SourcesListProps {
  sources: Source[];
  title?: string;
}

/** Liste der amtlichen Quellen mit Stand der Werte. */
export function SourcesList({ sources, title = "Quellen und Stand" }: SourcesListProps) {
  return (
    <section aria-labelledby="quellen" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 id="quellen" className="text-lg font-bold text-slate-900">
        {title}
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Werte für das Jahr 2026, zuletzt geprüft am{" "}
        <time dateTime={CONTENT_UPDATED_AT}>{CONTENT_UPDATED_LABEL}</time>. Die Ergebnisse sind Näherungswerte und
        ersetzen keine Steuerberatung; die Lohnabrechnung deines Arbeitgebers kann leicht abweichen.
      </p>
      <ul className="mt-4 space-y-3 text-sm">
        {sources.map((source) => (
          <li key={source.id} className="border-l-2 border-emerald-600 pl-3">
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
            >
              {source.label}
            </a>
            <span className="text-slate-500"> · {source.publisher}</span>
            <span className="block text-slate-600">{source.covers}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
