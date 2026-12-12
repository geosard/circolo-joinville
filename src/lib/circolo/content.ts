/**
 * Textos das páginas do Circolo.
 */

export const ORG = {
  name: "Circolo Italiano di Joinville",
  cnpj: "00.552.868/0001-02",
  opened: "17/04/1995",
  address: "Rua Professora Senhorinha Soares, 62",
  district: "Anita Garibaldi",
  city: "Joinville/SC",
  cep: "89202-060",
  whatsappDisplay: "(47) 99764-0806",
  whatsappDigits: "5547997640806",
  email: "circolo.joi.secretaria@gmail.com",
  hours: "Segunda a sexta, das 13h30 às 18h",
  dantePhone: "(47) 3026-6151",
  danteMobile: "(47) 9634-1911",
  danteSite: "http://www.ladantejoinville.com.br/",
  facebook: "https://www.facebook.com/circoloitalianojoinville/",
  map: "https://www.google.com/maps/search/?api=1&query=Rua+Professora+Senhorinha+Soares+62+Anita+Garibaldi+Joinville",
  /** Recadastro de quem já é associado. Novo sócio pede a ficha pelo WhatsApp. */
  memberForm:
    "https://docs.google.com/forms/d/e/1FAIpQLSdOcQDlWp9eGLIXUdjNrrm-XGWyPOSBqeNj-vfgXwBRCpkabw/viewform",
} as const;

export function asset(path: string) {
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${path.replace(/^\//, "")}`;
}

export function waLink(text: string) {
  return `https://wa.me/${ORG.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre" },
  { to: "/servicos", label: "Serviços" },
  { to: "/publicacoes", label: "Publicações" },
  { to: "/contato", label: "Contato" },
] as const;

export type PageSearch = { page?: number };

export function readPage(search: Record<string, unknown>): PageSearch {
  const raw = search.page;
  const n = typeof raw === "string" || typeof raw === "number" ? Number(raw) : 1;
  return { page: Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1 };
}

export function slicePage<T>(items: T[], page: number, size: number) {
  const pages = Math.max(1, Math.ceil(items.length / size));
  if (page < 1 || page > pages) return { pages, rows: [] as T[], valid: false };
  const start = (page - 1) * size;
  return { pages, rows: items.slice(start, start + size), valid: true };
}

export const agenda = [
  {
    when: "Fevereiro a novembro",
    title: "Noite do Associado",
    body: "Jantar mensal preparado pelas comunidades associadas. Gratuito para o sócio e dependentes. O convidado paga o valor da edição.",
    kind: "Recorrente",
  },
  {
    when: "Sábados, 12h às 13h",
    title: "Caffè Italia",
    body: "Programa na Udesc FM 91,9: língua, cultura, entrevistas e música.",
    kind: "Recorrente",
  },
  {
    when: "Março a junho e agosto a novembro",
    title: "Curso regular de italiano",
    body: "3 horas, uma vez por semana, 51 horas no semestre. Turnos matutino, vespertino e noturno. Material: Nuovo Progetto Italiano.",
    kind: "Recorrente",
  },
  {
    when: "Janeiro, fevereiro e julho",
    title: "Curso intensivo",
    body: "Mesmo material dos cursos regulares. Turmas informadas pela secretaria.",
    kind: "Recorrente",
  },
  {
    when: "Outubro",
    title: "Settimana della lingua italiana nel mondo",
    body: "Semana anual de difusão da língua e da cultura italiana.",
    kind: "Recorrente",
  },
  {
    when: "Segunda a sexta, 9h–11h e 14h–21h",
    title: "Exposição permanente",
    body: "Galeria Cavaliere Moacir Luiz Bogo, aberta em 14/07/2016, com 21 réplicas de mestres da pintura italiana. Aberta ao público.",
    kind: "Permanente",
  },
  {
    when: "Anual",
    title: "VinVeneto",
    body: "Baile no Expocentro Edmundo Doubrawa.",
    kind: "Anual",
  },
] as const;

export const publications = [
  {
    title: "Missa do Imigrante Italiano",
    date: "Homenagem aos 29 anos do Circolo",
    body: "Missa em italiano no Santuário Sagrado Coração de Jesus pelos 29 anos do Circolo, os 150 anos da imigração italiana e homenagem póstuma a Moacir Luiz Bogo. Celebrou o padre Mário Tito Angioletti. O Grupo de Teatro Testitza recriou a partida da Itália e a chegada ao Brasil.",
    href: asset("/docs/homenagem.pdf"),
    hrefLabel: "PDF da homenagem",
  },
  {
    title: "Nota sobre consulado em Santa Catarina",
    date: "Comunicado do Comites PR/SC",
    body: "Nota do Comites PR/SC sobre a instalação de um consulado italiano em Santa Catarina.",
    href: "https://comitesprsc.org.br/sobre-a-suposta-instalacao-de-um-consulado-italiano-em-santa-catarina/",
    hrefLabel: "Ler a nota",
  },
  {
    title: "Italianidade em Joinville",
    date: "Livro de Moacir Luiz Bogo · R$ 25",
    body: "Relatos de manifestações culturais e folclóricas. O autor doou ao Circolo o direito integral sobre as vendas. Noite de autógrafos em 14/07/2016, junto da abertura da exposição. Venda pela secretaria.",
    href: waLink("Olá! Quero comprar o livro Italianidade em Joinville (R$ 25)."),
    hrefLabel: "Pedir pelo WhatsApp",
  },
  {
    title: "Calendário ilustrado 2026",
    date: "2026",
    body: "Pôster do ano, em PDF.",
    href: asset("/docs/calendario-2026.pdf"),
    hrefLabel: "Abrir o PDF",
  },
  {
    title: "VinVeneto 2023",
    date: "24 a 27/08/2023",
    body: "Baile de 24 a 27 de agosto de 2023, no Expocentro Edmundo Doubrawa.",
    href: asset("/contato"),
    hrefLabel: "Falar com a secretaria",
  },
  {
    title: "Recortes de imprensa",
    date: "2015 e 2016",
    body: "Notas do Jornal Notícias do Dia sobre a imigração italiana e a exposição renascentista, e vídeo da Revista Insieme nº 212, de 23/07/2016.",
  },
  {
    title: "Galeria publicitária da cancha de bocha",
    date: "Quadro por dois anos",
    body: "Sobrenome, lugar de origem na Itália e brasão ou logomarca. A contribuição é para pintar a fachada e instalar ventilação ou ar-condicionado no salão.",
    href: asset("/socios"),
    hrefLabel: "Ver os quadros",
  },
  {
    title: "Estatuto e atas",
    date: "Secretaria",
    body: "Solicite estatuto, atas e relatórios à secretaria.",
    href: asset("/contato"),
    hrefLabel: "Pedir o documento",
  },
] as const;

export const convenios = [
  {
    name: "Dante Alighieri",
    image: asset("/midia/curso.png"),
    detail:
      "10% para sócios e dependentes nos cursos regular, intensivo e de conversação. Não vale para VIP e semi-VIP.",
  },
  {
    name: "Superótica São José",
    image: asset("/midia/otica.png"),
    detail:
      "20% à vista e 15% no crédito, em até 6 vezes, em armações, lentes e serviços.",
  },
  {
    name: "The Best Academia",
    image: asset("/midia/best.jpg"),
    detail:
      "Plano seco 30%, plano molhado 30%, plano seco e molhado 25%. Não acumula com promoção, não cobre matrícula, horário promocional, natação infantil nem hidroginástica.",
  },
  {
    name: "Poção Terapêutica",
    image: asset("/midia/pocao.png"),
    detail:
      "Farmácia de manipulação. 8% à vista e 5% no crédito, só para o associado, não para dependentes. Se a promoção da loja for maior, vale a maior, sem acumular.",
  },
  {
    name: "Romulo Piaz — psicologia",
    image: "",
    detail:
      "Atendimento a associados e familiares com mais de 12 anos. Sessão de 50 minutos, em geral semanal, abordagem cognitivo-comportamental. Servidão Rodolfo Piaz, 53, América. (47) 3435-0122 e (47) 98807-6247.",
  },
] as const;

export const quadros = [
  ["anderle-31.jpg", "Anderle"],
  ["anesi-10.jpg", "Anesi"],
  ["baschirotto-13.jpg", "Baschirotto"],
  ["bilibio-30.jpg", "Bilibio"],
  ["bogo-2.jpg", "Bogo"],
  ["bogo-3.jpg", "Bogo"],
  ["bogo-4.jpg", "Bogo"],
  ["bravo-6.jpg", "Bravo"],
  ["filippi-0.jpg", "Filippi"],
  ["fistarol-5.jpg", "Fistarol"],
  ["franz-29.jpg", "Franz"],
  ["guselotto-15.jpg", "Guselotto"],
  ["maestri-17.jpg", "Maestri"],
  ["odorizzi-11.jpg", "Odorizzi"],
  ["panini-16.jpg", "Panini"],
  ["saggiorato-1.jpg", "Saggiorato"],
  ["spricigo-20.jpg", "Spricigo"],
  ["stolf-9.jpg", "Stolf"],
  ["tomio-19.jpg", "Tomio"],
  ["toso-12.jpg", "Toso"],
  ["valle-7.jpg", "Valle"],
  ["zucco-8.jpg", "Zucco"],
].map(([file, nome]) => ({
  file: asset(`/midia/familias/${file}`),
  nome,
}));

type Row = { role: string; name: string };

function rows(pairs: string[]): Row[] {
  const out: Row[] = [];
  for (let i = 0; i < pairs.length; i += 2) {
    out.push({ role: pairs[i], name: pairs[i + 1] });
  }
  return out;
}

export const mandates: { period: string; note?: string; rows: Row[] }[] = [
  {
    period: "2005 / 2007",
    rows: rows([
      "Aventureiro", "Jaime Muraro",
      "Boa Vista", "Maria Uliano Alberton",
      "Cristo Rei", "Vital Tontini",
      "Guanabara", "Nivaldo José Barbieri",
      "Iririú", "Arnaldo Filippi",
      "Itinga", "Ezio Corrente",
      "Pirabeiraba", "Vildi Minatti Beltrame",
      "Sto Antonio – Km 18", "Nadir Beninca Zerminani",
      "Vila Nova (Centro)", "Jucélio P. Girardi",
    ]),
  },
  {
    period: "2007 / 2008",
    rows: rows([
      "América", "Valdivia Anesi",
      "Aventureiro", "Jaime Muraro",
      "Boa Vista", "Maria Uliano Alberton",
      "Cristo Rei", "Vital Tontini",
      "Dom Bosco", "Raulino Sotopietra",
      "Guanabara", "Nivaldo José Barbieri",
      "Iririú", "Arnaldo Filippi",
      "Itinga", "Ezio Corrente",
      "Pirabeiraba", "Vildi Minatti Beltrame",
      "Sto Antonio – Km 18", "Nadir B. Zerminani",
    ]),
  },
  {
    period: "2009 / 2011",
    rows: rows([
      "América", "José Anesi",
      "Boa Vista", "Maria Uliano Alberton",
      "Cristo Rei", "Verginio Tontini",
      "Dom Bosco", "Raulino Sotopietra",
      "Itaum", "Nilton Ceolin",
      "Itinga", "Devino Girardi",
      "Pirabeiraba", "Vanete Minatti Polzin",
      "Sto Antonio – Km 18", "Nadir Beninca Zerminani",
      "Vila Nova (Centro)", "Sandro Ant. Menestrina",
    ]),
  },
  {
    period: "2011 / 2013",
    rows: rows([
      "América", "José Anesi",
      "Boa Vista", "Maria Uliano Alberton",
      "Cristo Rei", "Verginio Tontini",
      "Dom Bosco", "Raulino Sotopietra",
      "Itaum", "Nilton Ceolin",
      "Itinga", "Ezio Corrente",
      "Pirabeiraba", "Aristides Furlani",
      "Sto Antonio – Km 18", "Nadir Beninca Zerminani",
      "Vila Nova (Centro)", "Sandro A. Menestrina",
    ]),
  },
  {
    period: "2013 / 2015",
    rows: rows([
      "América", "Valdivia Scholz Anesi",
      "Boa Vista", "Maria Uliano Alberton",
      "Cristo Rei", "Verginio Tontini",
      "Dom Bosco", "Raulino Sotopietra",
      "Itaum", "Nilton Ceolin",
      "Itinga", "Ezio Corrente / Vera",
      "Pirabeiraba", "Vilmar Minatti",
      "Sto Antonio – Km 18", "Nadir Beninca Zerminani",
      "Vila Nova (Centro)", "Célio Buzzi",
    ]),
  },
  {
    period: "2015 / 2017",
    rows: rows([
      "América", "Valdivia Scholz Anesi",
      "Boa Vista", "Maria Uliano Alberton",
      "Cristo Rei", "Verginio Tontini",
      "Dom Bosco", "Raulino Sotopietra",
      "Itaum", "Nilton Ceolin",
      "Itinga", "Ezio Corrente / Vera",
      "Pirabeiraba", "Vilmar Minatti",
      "Sto Antonio – Km 18", "Nadir Beninca Zerminani",
      "Vila Nova (Centro)", "Célio Buzzi",
    ]),
  },
  {
    period: "2017 / 2019",
    rows: rows([
      "Coordenadora geral", "Marli Venturi",
      "América", "Valdívia Anesi (Diva)",
      "Boa Vista", "Maria Uliano Alberton",
      "Cristo Rei", "Vergínio Tontini",
      "Itinga", "Esio Corrente",
      "Pirabeiraba", "Doroti / Vilmar Minatti",
      "Nona Carmela", "Gentil Sotopietra",
      "Dom Bosco", "Raulino Sotopietra",
      "Itaum", "Nilton Ceolin",
      "La Divina Società", "Rosemeri Laurindo",
      "Vila Nova", "Célio José Buzzi",
    ]),
  },
  {
    period: "2019 / 2021",
    rows: rows([
      "Coordenadora geral", "Valdívia Anesi (Diva)",
      "América", "Raul Claudio Schramm",
      "Boa Vista", "Maria Uliano Alberton",
      "Cristo Rei", "Vergínio Tontini",
      "Itinga", "Esio Corrente",
      "Pirabeiraba", "Doroti / Vilmar Minatti",
      "Nona Carmela", "Gentil Sotopietra",
      "Dom Bosco", "Raulino Sotopietra",
      "Itaum", "Nilton Ceolin",
      "La Divina Società", "Rosemeri Laurindo",
      "Vila Nova", "Célio José Buzzi",
    ]),
  },
  {
    period: "2021 / 2023",
    rows: rows([
      "Coordenadora geral", "Valdívia Anesi (Diva)",
      "América", "Raul Claudio Schramm",
      "Boa Vista", "Maria Uliano Alberton",
      "Cristo Rei", "Vergínio Tontini",
      "Itinga", "Esio Corrente",
      "Pirabeiraba", "Thiago Beltrame",
      "Nona Carmela", "Gentil Sotopietra",
      "Dom Bosco", "Raulino Sotopietra",
      "Itaum", "Nilton Ceolin",
      "La Divina Società", "Rosemeri Laurindo",
      "Vila Nova", "Célio José Buzzi",
    ]),
  },
  {
    period: "2023 / 2025",
    rows: rows([
      "Coordenadora geral", "Jucemara Colossi",
      "Diretor de eventos", "Jeferson Berlin",
      "América", "Valdívia Anesi (Diva)",
      "Boa Vista", "Maria Uliano Alberton",
      "Cristo Rei", "Vergínio Tontini",
      "Itinga", "Esio Corrente",
      "Pirabeiraba", "Thiago Beltrame",
      "Nona Carmela", "Gentil Sotopietra",
      "Dom Bosco", "Raulino Sotopietra",
      "Itaum", "Nilton Ceolin",
      "La Divina Società", "Rosemeri Laurindo",
      "Vila Nova", "Célio José Buzzi",
    ]),
  },
  {
    period: "2025 / 2027",
    rows: rows([
      "Coordenadora geral", "Fátima Deretti",
      "Diretor de eventos", "Aylton Bogo",
      "América", "Valdívia Anesi (Diva)",
      "Boa Vista", "Maria Uliano Alberton",
      "Cristo Rei", "Vergínio Tontini",
      "Itinga", "Esio Corrente",
      "Pirabeiraba", "Thiago Luiz Beltrame",
      "Nona Carmela", "Gentil Sotopietra",
      "Dom Bosco", "Raulino Sotopietra",
      "Itaum", "Nilton Ceolin",
      "La Divina Società", "Rosemeri Laurindo",
      "Vila Nova", "Célio José Buzzi",
    ]),
  },
];
