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
        title="Secretaria"
        lede="WhatsApp, e-mail e endereço da sede."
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
        </section>
        <form className="border border-ink/15 bg-surface p-5" onSubmit={(event) => event.preventDefault()}>
          <h2 className="font-serif text-xl">Mensagem</h2>
          <p className="mt-2 text-sm text-muted">A mensagem abre o WhatsApp da secretaria.</p>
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
