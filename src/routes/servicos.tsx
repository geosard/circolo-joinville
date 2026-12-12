import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/chrome";

export const Route = createFileRoute("/servicos")({
  head: () => ({ meta: [{ title: "Serviços · Circolo Italiano di Joinville" }] }),
  component: Servicos,
});

const items = [
  {
    href: "/curso" as const,
    title: "Curso de italiano",
    body: "Matrícula com a Dante Alighieri, no prédio do Circolo. Turmas de manhã, tarde e noite.",
  },
  {
    href: "/agenda" as const,
    title: "Agenda",
    body: "Noite do Associado, rádio, cursos e exposição.",
  },
  {
    href: "/socios" as const,
    title: "Associação e convênios",
    body: "Jantar mensal, biblioteca, descontos e a galeria de sobrenomes da cancha de bocha.",
  },
  {
    href: "/sede" as const,
    title: "Locação da sede",
    body: "Salão, auditório e cancha de bocha. Associados têm desconto na locação.",
  },
];

function Servicos() {
  return (
    <div>
      <PageIntro
        kicker="Serviços"
        title="Curso, agenda, associação e locação."
        lede="O que a secretaria atende neste endereço. A agência consular honorária atende em endereço próprio."
      />
      <div className="mx-auto grid max-w-5xl gap-4 px-4 py-8 md:grid-cols-2">
        {items.map((item) => (
          <Link key={item.href} to={item.href} className="border border-ink/15 bg-surface p-5">
            <h2 className="font-serif text-2xl text-green">{item.title}</h2>
            <p className="mt-2 text-sm text-muted">{item.body}</p>
          </Link>
        ))}
      </div>
      <section className="mx-auto max-w-5xl px-4">
        <h2 className="font-serif text-2xl">Agência consular</h2>
        <p className="mt-3 max-w-3xl text-sm">
          Rua Dona Francisca, 8300, Perini Business Park, bloco 9, módulo D. Telefones (47) 3842-1897 e
          (47) 99747-0039. Segunda a sexta, 9h às 12h e 13h30 às 16h30.
          E-mail secretaria@agenciaconsularjoinville.com.br.
        </p>
        <p className="mt-3 max-w-3xl text-sm">
          Assessoria jurídica: Studio Legale, stolf@studiolegale.adv.br, (47) 3029-2307.
        </p>
      </section>
    </div>
  );
}
