import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageIntro } from "@/components/site/chrome";
import { ORG, asset, waLink } from "@/lib/circolo/content";

export const Route = createFileRoute("/curso")({
  head: () => ({
    meta: [
      { title: "Curso de italiano · Circolo Italiano di Joinville" },
      {
        name: "description",
        content:
          "Curso de italiano no Circolo, com a Dante Alighieri: 3 horas por semana, 51 horas no semestre, três anos. Mensalidade informada na matrícula.",
      },
    ],
  }),
  component: Curso,
});

const facts = [
  ["Público", "Infantil, adolescentes e adultos."],
  ["Modalidades", "Regular, intensivo, conversação, preparatório de proficiência, viagem e intercâmbio."],
  ["Carga", "3 horas, uma vez por semana. 51 horas por semestre. Curso completo em 3 anos."],
  ["Calendário", "Regular: março a junho e agosto a novembro. Intensivo: janeiro, fevereiro e julho."],
  ["Turnos", "Matutino, vespertino e noturno. A página diz que as matrículas estão abertas."],
  ["Material", "Nuovo Progetto Italiano nos regulares e intensivos."],
  ["Imersão", "Cozinha, cinema e literatura, além da aula."],
  ["Preço", "Informado na matrícula. Sócio e dependente têm 10% no regular, intensivo e conversação, fora VIP e semi-VIP."],
];

function Curso() {
  const [nome, setNome] = useState("");
  const [turno, setTurno] = useState("Sem preferência");
  const text = `Olá! Quero me matricular no curso de italiano. Nome: ${nome || "(a informar)"}. Turno: ${turno}.`;

  return (
    <div>
      <PageIntro
        kicker="Curso de italiano"
        title="A aula é da Dante. O prédio é do Circolo."
        lede="A escola é a Dante Alighieri Comitato di Joinville, no mesmo endereço do Circolo. A matrícula é pedida aqui, pelo WhatsApp."
      />
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-8 md:grid-cols-[1fr_18rem]">
        <div>
          <img
            src={asset("/midia/curso.png")}
            alt="Ilustração de monumentos italianos usada na página do curso."
            className="mb-6 w-full border border-ink/15"
          />
          <dl className="divide-y divide-ink/15 border border-ink/15 bg-surface">
            {facts.map(([label, value]) => (
              <div key={label} className="grid gap-1 p-4 sm:grid-cols-[9rem_1fr]">
                <dt className="text-sm font-semibold">{label}</dt>
                <dd className="text-sm">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-muted">
            Dante Alighieri, Comitato di Joinville. {ORG.address}, {ORG.district}. Tel. {ORG.dantePhone}{" "}
            / cel. {ORG.danteMobile}.{" "}
            <a className="text-green underline" href={ORG.danteSite}>
              ladantejoinville.com.br
            </a>
          </p>
        </div>
        <form
          className="border border-ink/15 bg-surface p-5"
          onSubmit={(event) => event.preventDefault()}
        >
          <h2 className="font-serif text-xl">Reservar vaga</h2>
          <p className="mt-2 text-sm text-muted">
            Não há sistema de matrícula aqui. O botão abre o WhatsApp da secretaria com o texto pronto.
          </p>
          <label className="mt-4 block text-sm font-semibold" htmlFor="nome">
            Nome
          </label>
          <input
            id="nome"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            className="mt-1 h-11 w-full border border-ink/20 bg-paper px-3"
            autoComplete="name"
          />
          <label className="mt-4 block text-sm font-semibold" htmlFor="turno">
            Turno
          </label>
          <select
            id="turno"
            value={turno}
            onChange={(event) => setTurno(event.target.value)}
            className="mt-1 h-11 w-full border border-ink/20 bg-paper px-3"
          >
            <option>Sem preferência</option>
            <option>Matutino</option>
            <option>Vespertino</option>
            <option>Noturno</option>
          </select>
          <a
            className="mt-4 inline-flex h-12 w-full items-center justify-center bg-green px-4 text-center font-semibold text-paper"
            href={waLink(text)}
          >
            Enviar pelo WhatsApp
          </a>
        </form>
      </div>
    </div>
  );
}
