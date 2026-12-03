import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/layout";
import { useStore } from "@/components/site/store";
import { Img, PageHero, Reveal, SectionHead, FeatureCard } from "@/components/site/ui";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/wholesale")({
  head: () => seo("Wholesale & Distribution", "Bulk organic product enquiries, retailer and distributor partnerships and supplier collaboration with Organic Specialities LLP."),
  component: Wholesale,
});

function Wholesale() {
  const { data } = useStore();
  return (
    <SiteLayout>
      <PageHero eyebrow="Wholesale & Distribution" title="Wholesale Supply of Organic Products" text={data.settings.wholesaleIntro} image="/assets/warehouse.jpg" />
      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-2">
        <SectionHead eyebrow="Overview" title="Wholesale Trading Overview" text="From enquiry to dispatch, we coordinate bulk supply across our organic categories — helping businesses source a varied range through one point of contact." />
        <div className="grid grid-cols-2 gap-4">
          <Reveal><Img src="/assets/packaging.jpg" alt="Packaging organic products" className="aspect-[3/4] w-full rounded-2xl object-cover" /></Reveal>
          <Reveal delay={120} className="mt-10"><Img src="/assets/pulses.jpg" alt="Bulk pulses" className="aspect-[3/4] w-full rounded-2xl object-cover" /></Reveal>
        </div>
      </section>
      <section className="bg-card py-24">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard icon="box" title="Bulk Product Enquiries" text="Share quantities and product needs for bulk requirements." i={0} />
          <FeatureCard icon="store" title="Retailer Partnerships" text="Supply support for organic stores, supermarkets and specialty retailers." i={1} />
          <FeatureCard icon="truck" title="Distributor Partnerships" text="Work with us to take organic products to wider markets." i={2} />
          <FeatureCard icon="sprout" title="Supplier Collaboration" text="Suppliers of organic products are welcome to connect with us." i={3} />
          <FeatureCard icon="handshake" title="B2B Enquiries" text="Hotels, restaurants, processors and businesses can reach out directly." i={4} />
          <FeatureCard icon="chat" title="Clear Coordination" text="One point of contact and regular communication throughout." i={5} />
        </div>
      </section>
      <section className="container-x py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHead eyebrow="Get started" title="Partner With Organic Specialities LLP" text="Send us your wholesale enquiry and our team will reach out to discuss your requirements." />
            <Reveal className="mt-8"><Img src="/assets/grains.jpg" alt="Bulk grains" className="aspect-[4/3] w-full rounded-3xl object-cover" /></Reveal>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6 shadow-elegant sm:p-10">
            <h3 className="mb-6 font-display text-2xl">Wholesale Enquiry Form</h3>
            <EnquiryForm defaultType="Wholesale Enquiry" />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
