import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/chrome";
import { agenda, asset } from "@/lib/circolo/content";

export const Route = createFileRoute("/agenda")({
  head: () => ({ meta: [{ title: "Agenda · Circolo Italiano di Joinville" }] }),
  component: AgendaPage,
});

function AgendaPage() {
  return (
    <div>
      <PageIntro
        kicker="Agenda"
        title="Agenda"
        lede="Noite do Associado, rádio, cursos e exposição. A próxima data da Noite é informada pela secretaria."
      />
      <div className="mx-auto max-w-5xl px-4 py-8">
        <ol className="divide-y divide-ink/15 border border-ink/15 bg-surface">
          {agenda.map((item) => (
            <li key={item.title} className="grid gap-2 p-4 md:grid-cols-[11rem_1fr]">
              <div>
                <p className="text-sm font-semibold text-green">{item.kind}</p>
                <p className="text-sm">{item.when}</p>
              </div>
              <div>
                <h2 className="font-serif text-xl">{item.title}</h2>
                <p className="mt-1 text-sm">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm">
          <a className="font-semibold text-green underline" href={asset("/docs/calendario-2026.pdf")}>
            Abrir o calendário ilustrado 2026 (PDF)
          </a>
        </p>
      </div>
    </div>
  );
}
