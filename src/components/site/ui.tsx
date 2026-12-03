import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { FALLBACK_IMG } from "./data";

export function Img({ src, alt, className = "", eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [s, setS] = useState(src || FALLBACK_IMG);
  useEffect(() => setS(src || FALLBACK_IMG), [src]);
  return (
    <img
      src={s}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      onError={() => setS(FALLBACK_IMG)}
      className={className}
    />
  );
}

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${on ? "reveal-on" : ""} ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
      <span className="h-px w-8 bg-gold" />
      {children}
    </span>
  );
}

export function SectionHead({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <Reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 font-display text-3xl leading-tight text-foreground sm:text-4xl lg:text-[2.75rem]">{title}</h2>
      {text && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{text}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, text, image }: { eyebrow: string; title: string; text: string; image: string }) {
  return (
    <section className="relative overflow-hidden bg-deep text-cream">
      <Img src={image} alt="" eager className="absolute inset-0 h-full w-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-hero-fade" />
      <div className="container-x relative py-24 sm:py-32">
        <div className="max-w-2xl animate-fade-up">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">{eyebrow}</span>
          <h1 className="mt-4 font-display text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">{text}</p>
        </div>
      </div>
    </section>
  );
}

type To = "/" | "/about" | "/products" | "/wholesale" | "/quality-sourcing" | "/partners" | "/contact";
export function BtnLink({ to, children, variant = "primary" }: { to: To; children: ReactNode; variant?: "primary" | "ghost" | "light" }) {
  const cls =
    variant === "primary" ? "btn-primary" : variant === "light" ? "btn-light" : "btn-ghost";
  return (
    <Link to={to} className={cls}>
      {children}
      <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
    </Link>
  );
}

export function Icon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const paths: Record<string, ReactNode> = {
    leaf: <path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15M5 19l8-8" />,
    truck: <><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></>,
    handshake: <path d="M3 12l4-4 4 2 3-3 7 6-4 4M7 8l-4 4 5 5 2-1m4 1l-3-3m5 0l-3-3" />,
    search: <><circle cx="11" cy="11" r="6" /><path d="M20 20l-4-4" /></>,
    shield: <path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z" />,
    chat: <path d="M4 5h16v11H8l-4 4z" />,
    box: <><path d="M3 7l9-4 9 4v10l-9 4-9-4z" /><path d="M3 7l9 4 9-4M12 11v10" /></>,
    users: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 20c0-3 3-5 6-5s6 2 6 5M15 15c3 0 6 1.5 6 4" /></>,
    store: <path d="M4 9l1-5h14l1 5M4 9v11h16V9M4 9h16M9 20v-6h6v6" />,
    check: <path d="M5 12l5 5 9-10" />,
    refresh: <path d="M20 12a8 8 0 11-3-6.3M20 4v5h-5" />,
    sprout: <path d="M12 21v-9m0 0c0-4-3-6-7-6 0 4 3 6 7 6zm0-2c0-4 3-7 7-7 0 4-3 7-7 7z" />,
    map: <><path d="M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
    phone: <path d="M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 6a2 2 0 012-2z" />,
    mail: <><path d="M3 6h18v12H3z" /><path d="M3 6l9 7 9-7" /></>,
    insta: <><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.5" /><circle cx="17" cy="7" r="0.6" fill="currentColor" /></>,
    whatsapp: <path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-3.9-1zM9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z" />,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {paths[name] ?? paths["leaf"]}
    </svg>
  );
}

export function FeatureCard({ icon, title, text, i = 0 }: { icon: string; title: string; text: string; i?: number }) {
  return (
    <Reveal delay={i * 70}>
      <div className="card-lift h-full rounded-2xl border border-border bg-card p-7">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
          <Icon name={icon} />
        </div>
        <h3 className="mt-5 font-display text-xl text-foreground">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
      </div>
    </Reveal>
  );
}
