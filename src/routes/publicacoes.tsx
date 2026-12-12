import { createFileRoute } from "@tanstack/react-router";
import { EmptyPage, PageIntro, Pagination } from "@/components/site/chrome";
import { publications, readPage, slicePage } from "@/lib/circolo/content";

const SIZE = 4;

export const Route = createFileRoute("/publicacoes")({
  validateSearch: readPage,
  head: () => ({ meta: [{ title: "Publicações · Circolo Italiano di Joinville" }] }),
  component: Publicacoes,
});

function Publicacoes() {
  const page = Route.useSearch().page ?? 1;
  const { pages, rows, valid } = slicePage([...publications], page, SIZE);

  return (
    <div>
      <PageIntro
        kicker="Publicações"
        title="Publicações"
        lede="Comunicados, o livro e o calendário."
      />
      <div className="mx-auto max-w-5xl px-4 py-8">
        {valid ? (
          <ol className="space-y-4">
            {rows.map((item) => (
              <li key={item.title} className="border border-ink/15 bg-surface p-5">
                <p className="text-sm font-semibold text-green">{item.date}</p>
                <h2 className="mt-1 font-serif text-2xl">{item.title}</h2>
                <p className="mt-2 text-sm">{item.body}</p>
                {"href" in item && item.href ? (
                  <a className="mt-3 inline-block font-semibold text-green underline" href={item.href}>
                    {item.hrefLabel}
                  </a>
                ) : null}
              </li>
            ))}
          </ol>
        ) : (
          <EmptyPage to="/publicacoes" />
        )}
        <Pagination page={valid ? page : 0} pages={pages} to="/publicacoes" />
      </div>
    </div>
  );
}
