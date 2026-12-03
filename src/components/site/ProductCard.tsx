import { Link } from "@tanstack/react-router";
import type { Product } from "./data";
import { useStore } from "./store";
import { Img } from "./ui";

export function ProductCard({ p }: { p: Product }) {
  const { data } = useStore();
  const c = data.categories.find((x) => x.id === p.categoryId);
  return (
    <div className="card-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Img src={p.image} alt={p.name} className="img-zoom h-full w-full object-cover" />
        <div className="absolute left-3 top-3 flex gap-2">
          {p.featured && <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-semibold text-deep">Featured</span>}
          <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${p.available ? "bg-card text-primary" : "bg-foreground text-background"}`}>
            {p.available ? "Available" : "On Request"}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brown">{c?.name ?? "Organic"}</span>
        <h3 className="mt-2 font-display text-lg text-foreground">{p.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
        {p.price && <p className="mt-3 text-sm font-semibold text-primary">{p.price}</p>}
        <Link to="/contact" search={{ product: p.name }} className="btn-ghost mt-5 !py-2.5">Request Wholesale Enquiry</Link>
      </div>
    </div>
  );
}
