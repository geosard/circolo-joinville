import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageIntro } from "@/components/site/chrome";
import { ORG, waLink } from "@/lib/circolo/content";

export const Route = createFileRoute("/contato")({
  head: () => ({ meta: [{ title: "Contato · Circolo Italiano di Joinville" }] }),
  component: Contato,
});

function Contato() {
  const [nome, setNome] = useState("");
  const [assunto, setAssunto] = useState("Curso de italiano");
  const text = `Olá! Sou ${nome || "(nome)"}. Assunto: ${assunto}.`;

  return (
    <div>
      <PageIntro
        kicker="Contato"
        title="Um telefone, um horário, um endereço."
        lede="O site oficial imprime estes dados no rodapé. Outros cadastros divergem. A divergência está escrita embaixo, não escondida."
      />
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-8 md:grid-cols-2">
        <section className="space-y-4 text-sm">
          <h2 className="font-serif text-2xl">Secretaria do Circolo</h2>
          <p>
            {ORG.address}
            <br />
            {ORG.district}, {ORG.city}, CEP {ORG.cep}
          </p>
          <p>{ORG.hours}</p>
          <p>
            WhatsApp{" "}
            <a className="font-semibold text-green underline" href={`https://wa.me/${ORG.whatsappDigits}`}>
              {ORG.whatsappDisplay}
            </a>
          </p>
          <p>
            E-mail{" "}
            <a className="font-semibold text-green underline" href={`mailto:${ORG.email}`}>
              {ORG.email}
            </a>
          </p>
          <p>
            Escola Dante Alighieri {ORG.dantePhone} / {ORG.danteMobile}
          </p>
          <p>
            <a className="font-semibold text-green underline" href={ORG.map}>
              Abrir o endereço no mapa
            </a>
          </p>
          <p>
            <a className="font-semibold text-green underline" href={ORG.facebook}>
              Facebook do Circolo
            </a>
          </p>
          <h2 className="pt-4 font-serif text-2xl">O que não bate</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Cadastros públicos listam também o telefone (47) 3455-0665 e o e-mail circolo.joi@terra.com.br.
              O site do Circolo não usa esses contatos no rodapé.
            </li>
            <li>
              Diretórios comerciais mostram expediente das 9h às 18h, e quinta até mais tarde. O rodapé do
              site diz 13h30 às 18h. A exposição abre 9h–11h e 14h–21h. São três horários publicados.
            </li>
            <li>
              Agência consular: Rua Dona Francisca, 8300, Perini Business Park, bloco 9, módulo D.
              (47) 3842-1897 e (47) 99747-0039. 9h–12h e 13h30–16h30.
              secretaria@agenciaconsularjoinville.com.br. A página de atividades ainda cita outro endereço.
            </li>
          </ul>
        </section>
        <form className="border border-ink/15 bg-surface p-5" onSubmit={(event) => event.preventDefault()}>
          <h2 className="font-serif text-xl">Mensagem</h2>
          <p className="mt-2 text-sm text-muted">Abre o WhatsApp. Nada é gravado neste site.</p>
          <label className="mt-4 block text-sm font-semibold" htmlFor="contato-nome">
            Nome
          </label>
          <input
            id="contato-nome"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            className="mt-1 h-11 w-full border border-ink/20 bg-paper px-3"
            autoComplete="name"
          />
          <label className="mt-4 block text-sm font-semibold" htmlFor="contato-assunto">
            Assunto
          </label>
          <select
            id="contato-assunto"
            value={assunto}
            onChange={(event) => setAssunto(event.target.value)}
            className="mt-1 h-11 w-full border border-ink/20 bg-paper px-3"
          >
            <option>Curso de italiano</option>
            <option>Associação</option>
            <option>Noite do Associado</option>
            <option>Locação</option>
            <option>Outro</option>
          </select>
          <a
            className="mt-4 inline-flex h-12 w-full items-center justify-center bg-green px-4 font-semibold text-paper"
            href={waLink(text)}
          >
            Abrir WhatsApp
          </a>
        </form>
      </div>
    </div>
  );
}
