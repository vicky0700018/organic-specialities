import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, CtaBand } from "@/components/site/layout";
import { useStore } from "@/components/site/store";
import { Img, PageHero, Reveal, SectionHead, Icon } from "@/components/site/ui";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/partners")({
  head: () => seo("Our Partners", "Partnership opportunities for suppliers, distributors, retailers and bulk buyers of organic products."),
  component: Partners,
});

const CARDS = [
  ["sprout", "Supplier Partnerships", "Farmers, producers and processors of organic products can partner with us to reach business buyers.", "/assets/sourcing.jpg"],
  ["truck", "Distributor Opportunities", "Distributors can work with us for a steady organic product range across categories.", "/assets/warehouse.jpg"],
  ["store", "Retailer Collaboration", "Retail stores can source a varied organic assortment through one trading partner.", "/assets/other.jpg"],
  ["box", "Bulk Buyer Relationships", "Food businesses and institutions can rely on us for bulk organic requirements.", "/assets/packaging.jpg"],
] as const;

function Partners() {
  const { data } = useStore();
  return (
    <SiteLayout>
      <PageHero eyebrow="Our Partners" title="Grow Together in Organic Trade" text={data.settings.partnersIntro} image="/assets/partnership.jpg" />
      <section className="container-x py-24">
        <SectionHead center eyebrow="Opportunities" title="Partnership Opportunities" text="We are actively welcoming new partners across the organic supply chain." />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {CARDS.map(([ic, t, x, img], i) => (
            <Reveal key={t} delay={(i % 2) * 80}>
              <div className="card-lift group grid h-full overflow-hidden rounded-3xl border border-border bg-card sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <div className="overflow-hidden"><Img src={img} alt={t} className="img-zoom h-48 w-full object-cover sm:h-full" /></div>
                <div className="p-7">
                  <Icon name={ic} className="h-7 w-7 text-leaf" />
                  <h3 className="mt-4 font-display text-xl">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{x}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="Interested in Partnering With Us?" text="Send a business enquiry and let's explore how we can work together." />
    </SiteLayout>
  );
}
