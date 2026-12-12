import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { ORG, asset, nav, type PageSearch } from "@/lib/circolo/content";

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-surface">
      <p className="bg-green px-4 py-2 text-center text-sm text-paper">
        Protótipo. O site oficial é{" "}
        <a className="underline" href="https://www.circolo.com.br/">
          circolo.com.br
        </a>
        .
      </p>
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src={asset("/midia/logo.png")}
            alt="Circolo Italiano di Joinville"
            className="h-12 w-auto"
          />
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} label={item.label} pathname={pathname} />
          ))}
        </nav>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-ink/20 md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
          <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
        </button>
      </div>
      {open ? (
        <nav id="menu-mobile" className="border-t border-ink/15 px-4 py-2 md:hidden" aria-label="Principal">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              label={item.label}
              pathname={pathname}
              block
              onNavigate={() => setOpen(false)}
            />
          ))}
        </nav>
      ) : null}
    </header>
  );
}

function NavLink({
  to,
  label,
  pathname,
  block,
  onNavigate,
}: {
  to: (typeof nav)[number]["to"];
  label: string;
  pathname: string;
  block?: boolean;
  onNavigate?: () => void;
}) {
  const active = to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);
  return (
    <Link
      to={to}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`px-3 py-3 text-sm font-semibold ${block ? "block" : "inline-block"} ${
        active ? "text-green underline decoration-2 underline-offset-4" : "text-ink"
      }`}
    >
      {label}
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-ink/15 bg-green text-paper">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl">{ORG.name}</p>
          <p className="mt-2 text-sm">
            {ORG.address}
            <br />
            {ORG.district}, {ORG.city}
            <br />
            CEP {ORG.cep}
          </p>
          <p className="mt-2 text-sm">CNPJ {ORG.cnpj}</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Secretaria</p>
          <p className="mt-2">{ORG.hours}</p>
          <p className="mt-2">
            <a className="underline" href={`https://wa.me/${ORG.whatsappDigits}`}>
              WhatsApp {ORG.whatsappDisplay}
            </a>
          </p>
          <p>
            <a className="underline" href={`mailto:${ORG.email}`}>
              {ORG.email}
            </a>
          </p>
          <p className="mt-2">Escola Dante Alighieri {ORG.dantePhone}</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Páginas</p>
          <ul className="mt-2 space-y-1">
            <li><Link className="underline" to="/curso">Curso de italiano</Link></li>
            <li><Link className="underline" to="/agenda">Agenda</Link></li>
            <li><Link className="underline" to="/socios">Sócios e convênios</Link></li>
            <li><Link className="underline" to="/sede">A sede</Link></li>
            <li><Link className="underline" to="/diretorias">Diretorias</Link></li>
            <li>
              <a className="underline" href={ORG.facebook}>
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export function PageIntro({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="border-b border-ink/15 bg-surface">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-green">{kicker}</p>
        <h1 className="mt-2 font-serif text-3xl text-ink md:text-4xl">{title}</h1>
        <p className="mt-3 max-w-3xl text-base text-muted">{lede}</p>
      </div>
    </header>
  );
}

export function Pagination({
  page,
  pages,
  to,
}: {
  page: number;
  pages: number;
  to: "/agenda" | "/publicacoes" | "/socios" | "/diretorias";
}) {
  if (pages <= 1) return null;
  const items = Array.from({ length: pages }, (_, i) => i + 1);
  return (
    <nav className="mt-8 flex flex-wrap items-center gap-2" aria-label="Paginação">
      {items.map((n) => (
        <Link
          key={n}
          to={to}
          search={{ page: n } satisfies PageSearch}
          aria-current={n === page ? "page" : undefined}
          className={`inline-flex h-11 min-w-11 items-center justify-center border px-3 text-sm font-semibold ${
            n === page ? "border-green bg-green text-paper" : "border-ink/20 bg-surface text-ink"
          }`}
        >
          {n}
        </Link>
      ))}
    </nav>
  );
}

export function EmptyPage({ to }: { to: "/agenda" | "/publicacoes" | "/socios" | "/diretorias" }) {
  return (
    <p className="bg-surface p-6 text-ink">
      Não há itens nesta página.{" "}
      <Link to={to} search={{ page: 1 }} className="font-semibold text-green underline">
        Voltar à página 1
      </Link>
      .
    </p>
  );
}
