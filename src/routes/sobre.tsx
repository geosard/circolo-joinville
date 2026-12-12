import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/chrome";
import { ORG } from "@/lib/circolo/content";

export const Route = createFileRoute("/sobre")({
  head: () => ({ meta: [{ title: "Sobre · Circolo Italiano di Joinville" }] }),
  component: Sobre,
});

function Sobre() {
  return (
    <div>
      <PageIntro
        kicker="A entidade"
        title="Uma associação, não uma escola solta."
        lede="Associação privada fundada em 1995. Reúne as comunidades de bairro, mantém a sede de Anita Garibaldi e abriga o curso da Dante Alighieri."
      />
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-8 md:grid-cols-2">
        <section>
          <h2 className="font-serif text-2xl">Registro</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="font-semibold">Razão social</dt>
              <dd>Circolo Italiano di Joinville</dd>
            </div>
            <div>
              <dt className="font-semibold">CNPJ</dt>
              <dd>{ORG.cnpj} · associação privada · ativa</dd>
            </div>
            <div>
              <dt className="font-semibold">Abertura</dt>
              <dd>{ORG.opened}. A sede própria é de 21/11/2004, com 1.200 m² em três pavimentos.</dd>
            </div>
            <div>
              <dt className="font-semibold">O que o próprio site afirma</dt>
              <dd>
                O material anterior estima 600 mil habitantes em Joinville e 25% de origem italiana.
                Esse percentual não é reproduzido aqui: não foi conferido em fonte censitária.
              </dd>
            </div>
          </dl>
        </section>
        <section>
          <h2 className="font-serif text-2xl">O que acontece no prédio</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
            <li>Noite do Associado, de fevereiro a novembro.</li>
            <li>Curso de italiano da Dante Alighieri, Comitato di Joinville.</li>
            <li>Coral 4 Vozes, fundado em agosto de 2012.</li>
            <li>Teatro Stabile Zampardi (Testitza), filiado à AJOTE, peças de autores italianos.</li>
            <li>Caffè Italia, sábados, 12h às 13h, Udesc FM 91,9.</li>
            <li>Biblioteca com mais de mil livros e cerca de cem filmes italianos legendados.</li>
            <li>Exposição permanente de réplicas renascentistas, desde 14/07/2016.</li>
            <li>Baile VinVeneto, anual. A ficha completa no site ainda é a de 2023.</li>
          </ul>
          <p className="mt-4 text-sm">
            Há também grupos de música folclórica e presença em festas da comunidade, com equipes de polenta.
          </p>
        </section>
      </div>
      <div className="mx-auto flex max-w-5xl flex-wrap gap-3 px-4 pb-4">
        <Link to="/sede" className="inline-flex h-12 items-center bg-green px-5 font-semibold text-paper">
          A sede
        </Link>
        <Link to="/diretorias" className="inline-flex h-12 items-center border border-ink/20 bg-surface px-5 font-semibold">
          Diretorias publicadas
        </Link>
      </div>
    </div>
  );
}
