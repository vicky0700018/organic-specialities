import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteLayout, CtaBand } from "@/components/site/layout";
import { useStore } from "@/components/site/store";
import { PageHero, Icon } from "@/components/site/ui";
import { ProductCard } from "@/components/site/ProductCard";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/products")({
  validateSearch: (s: Record<string, unknown>): { category?: string } => (typeof s["category"] === "string" ? { category: s["category"] } : {}),
  head: () => seo("Products", "Browse organic grains, pulses, spices, fruits, vegetables, dry fruits, ingredients and natural products for wholesale."),
  component: Products,
});

function Products() {
  const { data } = useStore();
  const { category = "all" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [q, setQ] = useState("");
  const list = useMemo(
    () =>
      data.products
        .filter((p) => category === "all" || p.categoryId === category)
        .filter((p) => (p.name + p.description).toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => Number(b.featured) - Number(a.featured)),
    [data.products, category, q],
  );
  const chip = (id: string, label: string) => (
    <button key={id} onClick={() => navigate({ to: ".", search: id === "all" ? {} : { category: id } })}
      className={`rounded-full border px-4 py-2 text-sm transition ${category === id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`}>
      {label}
    </button>
  );
  return (
    <SiteLayout>
      <PageHero eyebrow="Products" title="Our Organic Product Range" text="Explore our wholesale catalogue and request an enquiry for any product. Items marked (Demo) are sample listings." image="/assets/spices.jpg" />
      <section className="container-x py-16">
        <div className="relative max-w-md">
          <Icon name="search" className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input aria-label="Search products" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..." className="field !mt-0 !rounded-full !pl-12" />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {chip("all", "All Products")}
          {data.categories.map((c) => chip(c.id, c.name))}
        </div>
        {list.length ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        ) : (
          <p className="mt-16 text-center text-muted-foreground">No products match your search.</p>
        )}
      </section>
      <CtaBand title="Looking for a Product Not Listed?" text="Tell us your requirement and we will check availability for you." />
    </SiteLayout>
  );
}
