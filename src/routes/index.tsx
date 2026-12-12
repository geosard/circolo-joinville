import { createFileRoute, Link } from "@tanstack/react-router";
import { asset } from "@/lib/circolo/content";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div>
      <section className="bg-paper">
        <img
          src={asset("/midia/fachada.jpg")}
          alt="Fachada da sede do Circolo Italiano di Joinville."
          width={940}
          height={350}
          className="mx-auto h-auto w-full max-w-5xl"
        />
      </section>

      <section className="border-b border-ink/15 bg-green text-paper">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-[1fr_16rem] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide">Joinville · desde 1995</p>
            <h1 className="mt-2 font-serif text-4xl">Circolo Italiano di Joinville</h1>
            <p className="mt-4 max-w-xl text-base">
              Associação cultural em Anita Garibaldi. Curso de italiano com a Dante Alighieri,
              jantar mensal dos associados e sede para a comunidade.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/curso" className="inline-flex h-12 items-center bg-paper px-5 font-semibold text-green">
                Quero estudar italiano
              </Link>
              <Link
                to="/socios"
                className="inline-flex h-12 items-center border border-paper px-5 font-semibold text-paper"
              >
                Quero ser sócio
              </Link>
            </div>
          </div>
          <img src={asset("/midia/logo.png")} alt="" className="hidden w-full bg-paper p-4 md:block" />
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 py-8 md:grid-cols-3">
        <article className="border border-ink/15 bg-surface p-5">
          <h2 className="font-serif text-2xl">Curso</h2>
          <p className="mt-2 text-sm text-muted">
            Infantil, adolescentes e adultos. Três horas por semana, 51 horas no semestre, em três anos.
            A escola Dante Alighieri funciona neste endereço. O valor da mensalidade é informado na matrícula.
          </p>
          <Link to="/curso" className="mt-4 inline-block font-semibold text-green underline">
            Ver turmas
          </Link>
        </article>
        <article className="border border-ink/15 bg-surface p-5">
          <h2 className="font-serif text-2xl">Noite do Associado</h2>
          <p className="mt-2 text-sm text-muted">
            De fevereiro a novembro, uma comunidade prepara o jantar. Associado e dependente não pagam.
            A próxima data é informada pela secretaria.
          </p>
          <Link to="/agenda" className="mt-4 inline-block font-semibold text-green underline">
            Ver a agenda
          </Link>
        </article>
        <article className="border border-ink/15 bg-surface p-5">
          <h2 className="font-serif text-2xl">Sócio</h2>
          <p className="mt-2 text-sm text-muted">
            Contribuição anual informada na secretaria. O associado tem jantar mensal, biblioteca
            e descontos no curso, na ótica, na academia e na farmácia.
          </p>
          <Link to="/socios" className="mt-4 inline-block font-semibold text-green underline">
            Ver condições
          </Link>
        </article>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-8">
        <Link to="/curso" className="block">
          <img
            src={asset("/midia/dante-banner.jpg")}
            alt="Curso de italiano da Società Dante Alighieri, Comitato di Joinville."
            width={940}
            height={350}
            className="h-auto w-full border border-ink/15"
          />
        </Link>
      </section>
    </div>
  );
}
