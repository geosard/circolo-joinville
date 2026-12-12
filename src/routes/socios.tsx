import { createFileRoute } from "@tanstack/react-router";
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

function Socios() {
  const page = Route.useSearch().page ?? 1;
  const { pages, rows, valid } = slicePage(quadros, page, SIZE);

  return (
    <div>
      <PageIntro
        kicker="Sócios"
        title="Ser sócio"
        lede="O associado e os dependentes têm jantar mensal, biblioteca, espaço social e descontos. O valor da contribuição anual é passado pela secretaria — não consta no material público."
      />
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-8 lg:grid-cols-[1fr_16rem]">
        <div>
          <h2 className="font-serif text-2xl">O que o site promete</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
            {vantagens.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            A peça de 26/11 cobra R$ 50 do não sócio. Isso combina com jantar grátis para quem é associado,
            mas o valor do convidado pode mudar a cada edição. Não tratei R$ 50 como tabela fixa.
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
          A associação já pede estes dados ao associado: nome, e-mail, WhatsApp, cônjuge e ocupação.
          Quem ainda vai entrar pede a ficha acima. Quem já é associado preenche aqui. As respostas
          continuam no mesmo formulário da secretaria.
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
        <h2 className="font-serif text-2xl">Convênios com condição escrita</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {convenios.map((item) => (
            <article key={item.name} className="flex gap-4 border border-ink/15 bg-surface p-4">
              {item.image ? (
                <img src={item.image} alt="" className="h-16 w-16 object-contain" />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center border border-ink/15 text-xs font-semibold">
                  Sem logo
                </div>
              )}
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="mt-1 text-sm">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">
          O material antigo também mostra as marcas Gidion e um logotipo sem nome legível, sem percentual escrito.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8">
        <h2 className="font-serif text-2xl">Quadros publicados na cancha</h2>
        <p className="mt-2 max-w-3xl text-sm text-muted">
          A origem na Itália só aparece quando está escrita na imagem. São {quadros.length} quadros, em páginas de {SIZE}.
        </p>
        {valid ? (
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rows.map((quadro) => (
              <li key={quadro.file} className="border border-ink/15 bg-surface">
                <img src={quadro.file} alt={`Quadro da família ${quadro.nome}`} className="h-40 w-full object-cover" />
                <p className="p-3 text-sm font-semibold">{quadro.nome}</p>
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
    </div>
  );
}
