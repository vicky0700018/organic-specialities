import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/layout";
import { useStore } from "@/components/site/store";
import { PageHero, Icon, Reveal } from "@/components/site/ui";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { waLink } from "@/components/site/data";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { product?: string } => (typeof s["product"] === "string" ? { product: s["product"] } : {}),
  head: () => seo("Contact Us", "Contact Organic Specialities LLP in Kharghar, Panvel, Maharashtra for organic product wholesale enquiries."),
  component: Contact,
});

function Contact() {
  const { data } = useStore();
  const s = data.settings;
  const { product } = Route.useSearch();
  const rows = [
    ["map", "Registered Office", s.address, ""],
    ["phone", "Phone", s.phone || "To be updated", s.phone ? `tel:${s.phone}` : ""],
    ["mail", "Email", s.email || "To be updated", s.email ? `mailto:${s.email}` : ""],
    ["whatsapp", "WhatsApp", s.whatsapp || "To be updated", waLink(s.whatsapp)],
    ["insta", "Instagram", s.instagram ? "Follow us" : "To be updated", s.instagram],
  ] as const;
  return (
    <SiteLayout>
      <PageHero eyebrow="Contact Us" title="Let's Talk Organic Business" text="Reach out for wholesale enquiries, partnerships or general questions." image="/assets/vegetables.jpg" />
      <section className="container-x grid gap-10 py-20 lg:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <div className="rounded-3xl bg-gradient-forest p-8 text-cream sm:p-10">
            <h2 className="font-display text-2xl">{s.companyName}</h2>
            <ul className="mt-8 space-y-6">
              {rows.map(([ic, k, v, href]) => (
                <li key={k} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream/10 text-gold"><Icon name={ic} className="h-5 w-5" /></span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.18em] text-cream/60">{k}</p>
                    {href ? <a href={href} target="_blank" rel="noreferrer" className="break-words hover:text-gold">{v}</a> : <p className="break-words">{v}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <div className="rounded-3xl border border-border bg-card p-6 shadow-elegant sm:p-10">
          <h2 className="mb-6 font-display text-2xl">Send an Enquiry</h2>
          <EnquiryForm key={product ?? ""} defaultType={product ? "Wholesale Enquiry" : "General Enquiry"} defaultProduct={product ?? ""} />
        </div>
      </section>
      <section className="container-x pb-24">
        <div className="overflow-hidden rounded-3xl border border-border bg-card">
          <div className="grid lg:grid-cols-[1fr_2fr]">
            <div className="p-8 sm:p-10">
              <Icon name="map" className="h-8 w-8 text-leaf" />
              <h3 className="mt-4 font-display text-2xl">Our Location</h3>
              <p className="mt-3 text-muted-foreground">Kharghar, Panvel, Maharashtra — in the heart of Navi Mumbai, well connected to the Mumbai metropolitan region.</p>
              <p className="mt-4 text-sm">{s.address}</p>
            </div>
            <iframe title="Map of Kharghar, Panvel" className="h-80 w-full border-0 lg:h-full" loading="lazy"
              src="https://www.google.com/maps?q=Sector+13+Kharghar+Navi+Mumbai+Maharashtra&output=embed" />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
