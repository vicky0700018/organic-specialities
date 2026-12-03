import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, CtaBand } from "@/components/site/layout";
import { useStore } from "@/components/site/store";
import { Img, PageHero, Reveal, SectionHead, FeatureCard, Icon } from "@/components/site/ui";
import { COMPANY } from "@/components/site/data";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/about")({
  head: () => seo("About Us", "Learn about Organic Specialities LLP, its designated partners, vision, mission and company registration details."),
  component: About,
});

function About() {
  const { data } = useStore();
  const s = data.settings;
  const info = [
    ["Company Name", s.companyName], ["LLPIN", COMPANY.llpin], ["Business Type", COMPANY.type], ["Incorporation Date", COMPANY.incorporated],
    ["Status", COMPANY.status], ["ROC", COMPANY.roc], ["Paid-up Capital", COMPANY.capital], ["Business Activity", COMPANY.activity], ["Registered Address", s.address],
  ];
  return (
    <SiteLayout>
      <PageHero eyebrow="About Us" title="About Organic Specialities LLP" text="A wholesale trading business focused on all types of organic products." image="/assets/intro.jpg" />
      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-2">
        <SectionHead eyebrow="Who we are" title="Our Company Profile" text={s.aboutText} />
        <Reveal><Img src="/assets/grains.jpg" alt="Organic grains" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-elegant" /></Reveal>
      </section>
      <section className="bg-card py-24">
        <div className="container-x">
          <SectionHead eyebrow="What we do" title="Our Business Activities" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard icon="box" title="Wholesale Trading" text="Bulk trading of organic food and natural products." i={0} />
            <FeatureCard icon="sprout" title="Product Sourcing" text="Working with suppliers across organic categories." i={1} />
            <FeatureCard icon="truck" title="Distribution Support" text="Coordinating supply with distributors and retailers." i={2} />
            <FeatureCard icon="handshake" title="B2B Relationships" text="Serving businesses with responsive service." i={3} />
          </div>
        </div>
      </section>
      <section className="container-x grid gap-6 py-24 md:grid-cols-3">
        {[["Our Vision", s.vision, "leaf"], ["Our Mission", s.mission, "sprout"], ["Our Business Philosophy", s.philosophy, "handshake"]].map(([t, x, ic], i) => (
          <Reveal key={t} delay={i * 80}>
            <div className={`h-full rounded-3xl p-9 ${i === 1 ? "bg-gradient-forest text-cream" : "border border-border bg-card"}`}>
              <Icon name={ic ?? "leaf"} className={`h-8 w-8 ${i === 1 ? "text-gold" : "text-leaf"}`} />
              <h3 className="mt-5 font-display text-2xl">{t}</h3>
              <p className={`mt-3 leading-relaxed ${i === 1 ? "text-cream/80" : "text-muted-foreground"}`}>{x}</p>
            </div>
          </Reveal>
        ))}
      </section>
      <section className="bg-secondary/50 py-24">
        <div className="container-x">
          <SectionHead center eyebrow="Leadership" title="Our Designated Partners" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {data.partners.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <div className="card-lift h-full rounded-3xl bg-card p-8 text-center">
                  {p.photo ? (
                    <Img src={p.photo} alt={p.name} className="mx-auto h-28 w-28 rounded-full object-cover" />
                  ) : (
                    <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-forest font-display text-3xl text-cream">
                      {p.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                    </div>
                  )}
                  <h3 className="mt-6 font-display text-xl">{p.name}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-brown">{p.role}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{p.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="container-x py-24">
        <SectionHead eyebrow="Corporate information" title="Registration Details" />
        <Reveal className="mt-10 overflow-hidden rounded-3xl border border-border bg-card">
          <dl className="grid sm:grid-cols-2">
            {info.map(([k, v]) => (
              <div key={k} className="border-b border-border p-6 sm:odd:border-r">
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-brown">{k}</dt>
                <dd className="mt-2 text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>
      <CtaBand />
    </SiteLayout>
  );
}
