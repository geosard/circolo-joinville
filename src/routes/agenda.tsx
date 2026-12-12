import { createFileRoute } from "@tanstack/react-router";
import { EmptyPage, PageIntro, Pagination } from "@/components/site/chrome";
import { agenda, asset, readPage, slicePage } from "@/lib/circolo/content";

const SIZE = 4;

export const Route = createFileRoute("/agenda")({
  validateSearch: readPage,
  head: () => ({ meta: [{ title: "Agenda · Circolo Italiano di Joinville" }] }),
  component: AgendaPage,
});

function AgendaPage() {
  const page = Route.useSearch().page ?? 1;
  const { pages, rows, valid } = slicePage([...agenda], page, SIZE);

  return (
    <div>
      <PageIntro
        kicker="Agenda"
        title="O que se repete e o que já passou."
        lede="O que se repete no ano e o que já encerrou. O calendário em PDF está abaixo. Data que não aparece aqui ainda não foi confirmada pela secretaria."
      />
      <div className="mx-auto max-w-5xl px-4 py-8">
        {valid ? (
          <ol className="divide-y divide-ink/15 border border-ink/15 bg-surface">
            {rows.map((item) => (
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
        ) : (
          <EmptyPage to="/agenda" />
        )}
        <Pagination page={valid ? page : 0} pages={pages} to="/agenda" />
        <p className="mt-6 text-sm">
          <a className="font-semibold text-green underline" href={asset("/docs/calendario-2026.pdf")}>
            Abrir o calendário ilustrado 2026 (PDF)
          </a>
        </p>
      </div>
    </div>
  );
}
