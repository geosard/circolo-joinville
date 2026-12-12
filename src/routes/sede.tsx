import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/chrome";
import { ORG, waLink } from "@/lib/circolo/content";

export const Route = createFileRoute("/sede")({
  head: () => ({ meta: [{ title: "A sede · Circolo Italiano di Joinville" }] }),
  component: Sede,
});

const floors = [
  {
    title: "Primeiro piso",
    body: "Salão de festas, cantina, cozinha e cancha de bocha. O material publicado cita capacidades diferentes para o salão: 120, 250 e até 300 pessoas. A lotação válida é a confirmada pela secretaria.",
  },
  {
    title: "Segundo piso",
    body: "Secretarias do Circolo, do Circolo Trentino e da Afibra, espaço cultural, biblioteca, salas de aula e de reunião, e o auditório Domenico de Masi, para 100 pessoas. A agência consular honorária atende em outro endereço.",
  },
  {
    title: "Terceiro piso",
    body: "Salas comerciais. Sem metragem nem ocupação publicadas.",
  },
];

function Sede() {
  return (
    <div>
      <PageIntro
        kicker="Sede"
        title="1.200 m² em Anita Garibaldi, desde 2004."
        lede="Inaugurada em 21 de novembro de 2004. O texto público ainda diz que, em 2014, a sede passava por obra de acessibilidade e segurança. Não há atualização desse ponto."
      />
      <div className="mx-auto grid max-w-5xl gap-4 px-4 py-8 md:grid-cols-3">
        {floors.map((floor) => (
          <article key={floor.title} className="border border-ink/15 bg-surface p-5">
            <h2 className="font-serif text-xl">{floor.title}</h2>
            <p className="mt-3 text-sm">{floor.body}</p>
          </article>
        ))}
      </div>
      <section className="mx-auto max-w-5xl px-4">
        <h2 className="font-serif text-2xl">Locação</h2>
        <p className="mt-3 max-w-3xl text-sm">
          Sócios têm desconto na taxa de locação. Disponibilidade depende da agenda da secretaria.
          Endereço: {ORG.address}, {ORG.district}, {ORG.city}, CEP {ORG.cep}. Atendimento presencial {ORG.hours}.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            className="inline-flex h-12 items-center bg-green px-5 font-semibold text-paper"
            href={waLink("Olá! Quero consultar locação de espaço na sede do Circolo. Data pretendida: ")}
          >
            Consultar locação
          </a>
          <Link to="/contato" className="inline-flex h-12 items-center border border-ink/20 bg-surface px-5 font-semibold">
            Endereço e mapa
          </Link>
        </div>
      </section>
    </div>
  );
}
