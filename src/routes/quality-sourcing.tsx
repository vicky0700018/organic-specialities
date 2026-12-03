import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, CtaBand } from "@/components/site/layout";
import { useStore } from "@/components/site/store";
import { Img, PageHero, Reveal, SectionHead, Icon } from "@/components/site/ui";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/quality-sourcing")({
  head: () => seo("Quality & Sourcing", "Our quality-conscious approach to sourcing, selecting and handling organic products."),
  component: Quality,
});

const ITEMS = [
  ["sprout", "Product Sourcing Approach", "We aim to work with suppliers who share our interest in organic products and transparent dealings."],
  ["search", "Product Selection", "Products are selected based on buyer requirements, consistency and suitability for trade."],
  ["handshake", "Supplier Coordination", "Regular communication with suppliers helps us plan supply and keep buyers informed."],
  ["box", "Product Handling", "We pay attention to storage, packaging and handling during the trading process."],
  ["shield", "Business Standards", "We follow professional and ethical business practices in every transaction."],
  ["refresh", "Continuous Improvement", "We keep learning from partners and customers to improve our processes."],
] as const;

function Quality() {
  const { data } = useStore();
  return (
    <SiteLayout>
      <PageHero eyebrow="Quality & Sourcing" title="A Quality-Conscious Sourcing Approach" text={data.settings.qualityIntro} image="/assets/sourcing.jpg" />
      <section className="container-x py-24">
        <div className="grid gap-x-12 gap-y-4 lg:grid-cols-2">
          {ITEMS.map(([ic, t, x], i) => (
            <Reveal key={t} delay={(i % 2) * 80}>
              <div className="flex gap-5 border-b border-border py-8">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary"><Icon name={ic} className="h-7 w-7" /></div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-gold">0{i + 1}</p>
                  <h3 className="font-display text-xl">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{x}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-card py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal><Img src="/assets/vegetables.jpg" alt="Fresh organic vegetables" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-elegant" /></Reveal>
          <div>
            <SectionHead eyebrow="Transparency" title="Honest About What We Offer" text="Certification details for specific products are shared only when verified. Please ask our team about the documentation available for any product you are interested in." />
          </div>
        </div>
      </section>
      <CtaBand />
    </SiteLayout>
  );
}
