import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, CtaBand } from "@/components/site/layout";
import { useStore } from "@/components/site/store";
import { Img, Reveal, SectionHead, FeatureCard, Icon, Eyebrow, BtnLink } from "@/components/site/ui";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/")({
  head: () => seo("Organic Products Wholesale & Distribution", "Organic Specialities LLP connects businesses with a diverse range of organic products through professional wholesale trading and distribution."),
  component: Home,
});

const WHY = [
  ["leaf", "Diverse Organic Product Range", "Grains, pulses, spices, produce, dry fruits, ingredients and more from one trading partner."],
  ["truck", "Wholesale Trading Solutions", "Structured wholesale supply for bulk requirements of retailers and businesses."],
  ["store", "Business-Focused Approach", "We understand the needs of B2B buyers and plan supply around them."],
  ["search", "Quality-Conscious Sourcing", "Careful supplier selection and product checks as part of our process."],
  ["handshake", "Professional Business Relationships", "Long-term partnerships built on transparency and respect."],
  ["chat", "Reliable Communication", "Clear, timely updates from enquiry to dispatch."],
] as const;

const STEPS = [
  ["sprout", "Product Sourcing", "Identifying suppliers of organic products."],
  ["search", "Product Selection", "Choosing products that match buyer needs."],
  ["box", "Wholesale Trading", "Managing bulk orders and trade terms."],
  ["chat", "Business Coordination", "Aligning logistics and communication."],
  ["truck", "Distribution Partnerships", "Working with distributors to reach markets."],
] as const;

function Home() {
  const { data } = useStore();
  const s = data.settings;
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-deep text-cream">
        <Img src={s.heroImage} alt="Organic vegetables, grains, pulses and spices" eager className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="container-x relative flex min-h-[640px] items-center py-24 lg:min-h-[720px]">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur-sm">
              <Icon name="leaf" className="h-4 w-4" /> Organic Wholesale Trading
            </span>
            <h1 className="mt-6 font-display text-4xl leading-[1.05] sm:text-6xl lg:text-7xl">{s.heroHeading}</h1>
            <p className="mt-6 text-lg font-medium text-sage sm:text-xl">{s.heroSub}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-cream/75">{s.heroDesc}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/products" className="btn-light">Explore Our Products →</Link>
              <Link to="/partners" className="btn-outline-light">Become a Business Partner</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-3xl shadow-elegant">
            <Img src="/assets/intro.jpg" alt="Organic products arranged on shelves" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-2 hidden rounded-2xl bg-card p-5 shadow-elegant sm:block">
            <p className="font-display text-2xl text-primary">{data.categories.length}</p>
            <p className="text-xs text-muted-foreground">Product categories</p>
          </div>
        </Reveal>
        <div>
          <SectionHead eyebrow="About the company" title="Welcome to Organic Specialities LLP" text={s.introText} />
          <Reveal className="mt-8 grid gap-3 sm:grid-cols-2">
            {["Wholesale trading operations", "Diverse product portfolio", "Strong business relationships", "Customer-focused approach"].map((t) => (
              <div key={t} className="flex items-center gap-3 text-sm text-foreground"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-primary"><Icon name="check" className="h-4 w-4" /></span>{t}</div>
            ))}
          </Reveal>
          <div className="mt-9"><BtnLink to="/about">Learn More About Us</BtnLink></div>
        </div>
      </section>

      <section className="bg-card py-24">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHead eyebrow="What we trade" title="Our Product Categories" text="A wide organic portfolio for wholesale and bulk buyers." />
            <BtnLink to="/products" variant="ghost">View All Products</BtnLink>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.categories.map((c, i) => (
              <Reveal key={c.id} delay={(i % 4) * 70}>
                <Link to="/products" search={{ category: c.id }} className="group relative block aspect-[4/5] overflow-hidden rounded-2xl">
                  <Img src={c.image} alt={c.name} className="img-zoom absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-linear-to-t from-deep via-deep/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
                    <h3 className="font-display text-xl">{c.name}</h3>
                    <p className="mt-1 line-clamp-2 text-xs text-cream/75">{c.description}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-24">
        <SectionHead center eyebrow="Why choose us" title="A Trading Partner Built Around Your Business" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map(([i, t, x], n) => <FeatureCard key={t} icon={i} title={t} text={x} i={n} />)}
        </div>
      </section>

      <section className="relative overflow-hidden bg-deep py-24 text-cream">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Wholesale & Distribution</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">Connecting the Organic Supply Chain</h2>
            <p className="mt-4 leading-relaxed text-cream/75">{s.wholesaleIntro}</p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {["Suppliers", "Distributors", "Retailers", "Bulk Buyers"].map((t, i) => (
                <div key={t} className="rounded-2xl border border-cream/10 bg-cream/5 p-5">
                  <Icon name={["sprout", "truck", "store", "box"][i] ?? "leaf"} className="h-6 w-6 text-gold" />
                  <p className="mt-3 font-display text-lg">{t}</p>
                </div>
              ))}
            </div>
            <Link to="/wholesale" className="btn-light mt-9">Discuss Wholesale Opportunities →</Link>
          </div>
          <Reveal><Img src="/assets/warehouse.jpg" alt="Organic products warehouse" className="aspect-[4/3] w-full rounded-3xl object-cover" /></Reveal>
        </div>
      </section>

      <section className="container-x py-24">
        <SectionHead center eyebrow="How we work" title="Our Business Approach" />
        <div className="relative mt-14 grid gap-6 md:grid-cols-5">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-linear-to-r from-transparent via-gold to-transparent md:block" />
          {STEPS.map(([ic, t, x], i) => (
            <Reveal key={t} delay={i * 90} className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-elegant"><Icon name={ic} /></div>
              <p className="mt-4 text-xs font-semibold text-gold">0{i + 1}</p>
              <h3 className="mt-1 font-display text-lg">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{x}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center"><BtnLink to="/quality-sourcing" variant="ghost">Our Quality & Sourcing</BtnLink></div>
      </section>

      <section className="bg-secondary/60 py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1"><Img src="/assets/partnership.jpg" alt="Business partnership" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-elegant" /></Reveal>
          <div className="order-1 lg:order-2">
            <Eyebrow>Partnerships</Eyebrow>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">Grow With Us as a Business Partner</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{s.partnersIntro}</p>
            <div className="mt-9"><BtnLink to="/partners">Explore Partnership Opportunities</BtnLink></div>
          </div>
        </div>
      </section>

      {data.gallery.length > 0 && (
        <section className="container-x py-24">
          <SectionHead eyebrow="Gallery" title="A Glimpse of Our World" />
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            {data.gallery.slice(0, 6).map((g) => (
              <figure key={g.id} className="group relative overflow-hidden rounded-2xl">
                <Img src={g.image} alt={g.title} className="img-zoom aspect-square w-full object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-deep/90 to-transparent p-4 text-sm text-cream opacity-0 transition group-hover:opacity-100">{g.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <CtaBand />
    </SiteLayout>
  );
}
