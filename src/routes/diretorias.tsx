import { createFileRoute } from "@tanstack/react-router";
import { EmptyPage, PageIntro, Pagination } from "@/components/site/chrome";
import { mandates, readPage, slicePage } from "@/lib/circolo/content";

const SIZE = 2;

export const Route = createFileRoute("/diretorias")({
  validateSearch: readPage,
  head: () => ({ meta: [{ title: "Diretorias · Circolo Italiano di Joinville" }] }),
  component: Diretorias,
});

function Diretorias() {
  const page = Route.useSearch().page ?? 1;
  const { pages, rows, valid } = slicePage(mandates, page, SIZE);

  return (
    <div>
      <PageIntro
        kicker="Diretorias"
        title="Diretorias"
        lede="Coordenação 2025/2027: Fátima Deretti. Diretor de eventos: Aylton Bogo."
      />
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
        {valid ? (
          rows.map((mandate) => (
            <section key={mandate.period} className="border border-ink/15 bg-surface">
              <header className="border-b border-ink/15 px-4 py-3">
                <h2 className="font-serif text-2xl">{mandate.period}</h2>
                {mandate.note ? <p className="mt-1 text-sm text-muted">{mandate.note}</p> : null}
              </header>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-ink/15">
                    <th className="px-4 py-2 font-semibold">Função ou comunidade</th>
                    <th className="px-4 py-2 font-semibold">Nome</th>
                  </tr>
                </thead>
                <tbody>
                  {mandate.rows.map((row) => (
                    <tr key={`${mandate.period}-${row.role}`} className="border-b border-ink/10">
                      <td className="px-4 py-2">{row.role}</td>
                      <td className="px-4 py-2">{row.name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))
        ) : (
          <EmptyPage to="/diretorias" />
        )}
        <Pagination page={valid ? page : 0} pages={pages} to="/diretorias" />
      </div>
    </div>
  );
}
