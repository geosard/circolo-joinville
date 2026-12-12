import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { EmptyPage, PageIntro, Pagination } from "@/components/site/chrome";
import { convenios, ORG, quadros, readPage, slicePage, waLink } from "@/lib/circolo/content";

const SIZE = 6;

export const Route = createFileRoute("/socios")({
  validateSearch: readPage,
  head: () => ({ meta: [{ title: "Sócios · Circolo Italiano di Joinville" }] }),
  component: Socios,
});

const vantagens = [
  "Encontros mensais com jantar típico gratuito para o associado e dependentes.",
  "Uso do espaço social para jogos e festas familiares, conforme a agenda.",
  "Biblioteca no local ou a domicílio.",
  "Auditório para seminário, reunião ou palestra, conforme a agenda.",
  "Manifestações folclóricas: música e dança.",
  "Curso de língua italiana, com o desconto do convênio Dante.",
];

type Quadro = (typeof quadros)[number];

function Socios() {
  const page = Route.useSearch().page ?? 1;
  const { pages, rows, valid } = slicePage(quadros, page, SIZE);
  const [aberto, setAberto] = useState<Quadro | null>(null);

  return (
    <div>
      <PageIntro
        kicker="Sócios"
        title="Ser sócio"
        lede="Jantar mensal, biblioteca, espaço social e descontos. A contribuição anual é informada na secretaria."
      />
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-8 lg:grid-cols-[1fr_16rem]">
        <div>
          <h2 className="font-serif text-2xl">O que o associado tem</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
            {vantagens.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            O jantar mensal é gratuito para o associado e os dependentes. O convidado paga o valor da edição.
          </p>
        </div>
        <a
          className="inline-flex h-12 items-center justify-center bg-green px-4 text-center font-semibold text-paper"
          href={waLink("Olá! Quero a ficha para me associar ao Circolo Italiano di Joinville. Meu nome é: ")}
        >
          Pedir a ficha
        </a>
      </div>

      <section id="cadastro" className="mx-auto max-w-5xl px-4 pb-4">
        <h2 className="font-serif text-2xl">Já é associado? Atualize o contato</h2>
        <p className="mt-2 max-w-3xl text-sm">
          Se você já é associado, atualize nome, e-mail, WhatsApp, cônjuge e ocupação. Para associar-se, peça a ficha acima.
        </p>
        <iframe
          title="Recadastramento de contato do associado"
          src={`${ORG.memberForm}?embedded=true`}
          className="mt-4 h-[40rem] w-full border border-ink/15 bg-surface"
        />
        <a className="mt-3 inline-block font-semibold text-green underline" href={ORG.memberForm}>
          Abrir o formulário em página inteira
        </a>
      </section>

      <section className="mx-auto max-w-5xl px-4">
        <h2 className="font-serif text-2xl">Convênios</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {convenios.map((item) => (
            <article key={item.name} className="flex gap-4 border border-ink/15 bg-surface p-4">
              {item.image ? (
                <img src={item.image} alt="" className="h-16 w-16 object-contain" />
              ) : null}
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="mt-1 text-sm">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8">
        <h2 className="font-serif text-2xl">Quadros na cancha de bocha</h2>
        <p className="mt-2 max-w-3xl text-sm text-muted">
          Famílias com quadro na cancha. São {quadros.length} quadros. Toque no quadro para ampliar.
          O quadro leva o sobrenome, a origem italiana e o brasão. Fica por dois anos. A contribuição
          pinta a fachada e instala ventilação ou ar-condicionado.
        </p>
        <p className="mt-4">
          <a
            href={waLink("Olá. Quero informações para colocar um quadro na cancha de bocha.")}
            className="inline-flex h-12 items-center bg-green px-5 font-semibold text-paper"
          >
            Quero um quadro
          </a>
        </p>
        {valid ? (
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rows.map((quadro) => (
              <li key={quadro.file} className="border border-ink/15 bg-surface">
                <button
                  type="button"
                  className="block w-full text-left"
                  onClick={() => setAberto(quadro)}
                >
                  <img
                    src={quadro.file}
                    alt={`Quadro da família ${quadro.nome}`}
                    className="h-40 w-full object-cover"
                  />
                  <p className="p-3 text-sm font-semibold">{quadro.nome}</p>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4">
            <EmptyPage to="/socios" />
          </div>
        )}
        <Pagination page={valid ? page : 0} pages={pages} to="/socios" />
      </section>
      <QuadroAmpliado quadro={aberto} onClose={() => setAberto(null)} />
    </div>
  );
}

function QuadroAmpliado({ quadro, onClose }: { quadro: Quadro | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (quadro && !el.open) el.showModal();
    if (!quadro && el.open) el.close();
  }, [quadro]);

  return (
    <dialog
      ref={ref}
      aria-label={quadro ? `Quadro da família ${quadro.nome}` : "Quadro"}
      className="max-h-[92vh] w-[min(100%-1.5rem,36rem)] border border-ink/15 bg-surface p-3 backdrop:bg-ink/70"
      onClose={onClose}
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const inside =
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom;
        if (!inside) onClose();
      }}
    >
      {quadro ? (
        <>
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="font-semibold">{quadro.nome}</p>
            <button
              type="button"
              className="inline-flex h-11 items-center border border-ink/20 bg-paper px-4 font-semibold"
              onClick={onClose}
            >
              Fechar
            </button>
          </div>
          <img
            src={quadro.file}
            alt={`Quadro da família ${quadro.nome}`}
            className="max-h-[75vh] w-full object-contain"
          />
        </>
      ) : null}
    </dialog>
  );
}
