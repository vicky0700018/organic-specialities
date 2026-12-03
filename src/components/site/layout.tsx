import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useStore } from "./store";
import { Icon, Img } from "./ui";
import { waLink } from "./data";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/products", label: "Products" },
  { to: "/wholesale", label: "Wholesale & Distribution" },
  { to: "/quality-sourcing", label: "Quality & Sourcing" },
  { to: "/partners", label: "Our Partners" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Logo({ light = false }: { light?: boolean }) {
  const { data } = useStore();
  return (
    <Link to="/" className="flex min-w-0 items-center gap-3">
      {data.settings.logoUrl ? (
        <Img src={data.settings.logoUrl} alt="Logo" className="h-10 w-10 shrink-0 rounded-lg object-cover" />
      ) : (
        <img src="/favicon.svg" alt="" className="h-10 w-10 shrink-0" />
      )}
      <span className="min-w-0 leading-tight">
        <span className={`block truncate font-display text-lg ${light ? "text-cream" : "text-foreground"}`}>Organic Specialities</span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.3em] ${light ? "text-gold" : "text-brown"}`}>LLP · Wholesale</span>
      </span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 10);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`sticky top-0 z-50 border-b transition-all ${scrolled ? "border-border bg-cream/90 shadow-sm backdrop-blur-md" : "border-transparent bg-cream"}`}>
      <div className="container-x flex h-20 items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-6 xl:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="nav-link" activeOptions={{ exact: true }} activeProps={{ className: "nav-link nav-active" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="btn-primary hidden !py-2.5 xl:inline-flex">Enquire</Link>
        <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-border xl:hidden">
          <span className={`h-0.5 w-5 bg-foreground transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-5 bg-foreground transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-5 bg-foreground transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>
      <div className={`grid overflow-hidden transition-all duration-300 xl:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <nav className="min-h-0">
          <div className="container-x flex flex-col gap-1 pb-6">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className="rounded-lg px-3 py-3 text-base text-foreground hover:bg-secondary" activeProps={{ className: "bg-secondary font-semibold" }}>
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  const { data } = useStore();
  const s = data.settings;
  return (
    <footer className="bg-deep text-cream/80">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed">{s.footerText}</p>
        </div>
        <div>
          <h4 className="font-display text-lg text-cream">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="hover:text-gold">{n.label}</Link></li>
            ))}
            <li><Link to="/admin/login" className="hover:text-gold">Admin Login</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg text-cream">Products</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {data.categories.map((c) => (
              <li key={c.id}><Link to="/products" search={{ category: c.id }} className="hover:text-gold">{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg text-cream">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2"><Icon name="map" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{s.address}</li>
            <li className="flex gap-2"><Icon name="phone" className="h-4 w-4 shrink-0 text-gold" />{s.phone ? <a href={`tel:${s.phone}`}>{s.phone}</a> : "Phone to be updated"}</li>
            <li className="flex gap-2"><Icon name="mail" className="h-4 w-4 shrink-0 text-gold" />{s.email ? <a href={`mailto:${s.email}`} className="break-all">{s.email}</a> : "Email to be updated"}</li>
          </ul>
          <div className="mt-5 flex gap-3">
            <Social href={s.instagram} label="Instagram" icon="insta" />
            <Social href={waLink(s.whatsapp)} label="WhatsApp" icon="whatsapp" />
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Organic Specialities LLP. All rights reserved. LLPIN: ADB-2048</p>
          <p>Designed and development by <span className="text-gold">SOSynch Ai Tech</span></p>
        </div>
      </div>
    </footer>
  );
}

function Social({ href, label, icon }: { href: string; label: string; icon: string }) {
  if (!href) return <span title={`${label} not configured yet`} className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-full border border-cream/15 opacity-40"><Icon name={icon} className="h-4 w-4" /></span>;
  return <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition hover:border-gold hover:text-gold"><Icon name={icon} className="h-4 w-4" /></a>;
}

function Floating() {
  const { data } = useStore();
  const s = data.settings;
  const items = [
    { label: "Instagram", icon: "insta", href: s.instagram, cls: "bg-gold" },
    { label: "WhatsApp", icon: "whatsapp", href: waLink(s.whatsapp), cls: "bg-leaf" },
    { label: "Call", icon: "phone", href: s.phone ? `tel:${s.phone}` : "", cls: "bg-primary" },
  ];
  return (
    <div className="fixed bottom-4 right-3 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      {items.map((it) => (
        <div key={it.label} className="group relative flex items-center">
          <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-md bg-foreground px-3 py-1.5 text-xs text-background opacity-0 transition group-hover:opacity-100">
            {it.href ? it.label : `${it.label} – not configured yet`}
          </span>
          {it.href ? (
            <a href={it.href} target={it.label === "Call" ? undefined : "_blank"} rel="noreferrer" aria-label={it.label} className={`fab ${it.cls}`}>
              <Icon name={it.icon} className="h-5 w-5" />
            </a>
          ) : (
            <span role="button" aria-disabled="true" aria-label={`${it.label} not configured`} className={`fab ${it.cls} cursor-not-allowed opacity-50`}>
              <Icon name={it.icon} className="h-5 w-5" />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <Floating />
    </div>
  );
}

export function CtaBand({ title = "Let's Build a Stronger Organic Business Together", text = "Share your requirements and our team will get in touch to discuss wholesale opportunities." }: { title?: string; text?: string }) {
  const { data } = useStore();
  const wa = waLink(data.settings.whatsapp);
  return (
    <section className="container-x py-20">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-forest px-6 py-14 text-center text-cream sm:px-16">
        <div className="leaf-pattern absolute inset-0 opacity-10" />
        <h2 className="relative mx-auto max-w-2xl font-display text-3xl sm:text-4xl">{title}</h2>
        <p className="relative mx-auto mt-4 max-w-xl text-cream/80">{text}</p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/contact" className="btn-light">Contact Us</Link>
          {wa ? (
            <a href={wa} target="_blank" rel="noreferrer" className="btn-outline-light"><Icon name="whatsapp" className="h-4 w-4" />WhatsApp Enquiry</a>
          ) : (
            <span title="WhatsApp number not configured yet" className="btn-outline-light cursor-not-allowed opacity-60"><Icon name="whatsapp" className="h-4 w-4" />WhatsApp Enquiry</span>
          )}
        </div>
      </div>
    </section>
  );
}
