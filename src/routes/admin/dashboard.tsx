import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useStore } from "@/components/site/store";
import { Overview, Products, Categories, Partners, Enquiries, Gallery, SettingsForm } from "@/components/admin/modules";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({ meta: [{ title: "Admin Dashboard | Organic Specialities LLP" }, { name: "robots", content: "noindex" }] }),
  component: Dashboard,
});

const TABS = [
  ["overview", "Dashboard"], ["products", "Products"], ["categories", "Categories"], ["content", "Website Content"],
  ["partners", "Partners"], ["enquiries", "Enquiries"], ["contact", "Contact Info"], ["gallery", "Gallery"], ["settings", "Settings"],
] as const;

function Dashboard() {
  const { isAdmin, ready, logout, data } = useStore();
  const navigate = useNavigate();
  const [tab, setTab] = useState("overview");
  const [menu, setMenu] = useState(false);
  useEffect(() => { if (ready && !isAdmin) void navigate({ to: "/admin/login" }); }, [ready, isAdmin, navigate]);
  if (!ready || !isAdmin) return <div className="flex min-h-screen items-center justify-center text-muted-foreground">Loading…</div>;
  const label = TABS.find((t) => t[0] === tab)?.[1] ?? "";
  return (
    <div className="flex min-h-screen bg-muted">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-sidebar p-5 text-sidebar-foreground transition-transform lg:static lg:translate-x-0 ${menu ? "translate-x-0" : "-translate-x-full"}`}>
        <p className="font-display text-xl">Organic Specialities</p>
        <p className="text-xs text-gold">Admin Panel</p>
        <nav className="mt-8 grid gap-1">
          {TABS.map(([k, l]) => (
            <button key={k} onClick={() => { setTab(k); setMenu(false); }} className={`rounded-lg px-3 py-2.5 text-left text-sm transition ${tab === k ? "bg-sidebar-primary font-semibold text-sidebar-primary-foreground" : "hover:bg-sidebar-accent"}`}>{l}</button>
          ))}
        </nav>
      </aside>
      {menu && <div className="fixed inset-0 z-40 bg-deep/50 lg:hidden" onClick={() => setMenu(false)} />}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-card px-4 py-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button aria-label="Open menu" className="rounded-lg border border-border px-3 py-2 lg:hidden" onClick={() => setMenu(true)}>☰</button>
            <h1 className="truncate font-display text-2xl">{label}</h1>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Link to="/" className="btn-ghost !px-4 !py-2">View Site</Link>
            <button className="btn-primary !px-4 !py-2" onClick={() => { logout(); void navigate({ to: "/admin/login" }); }}>Logout</button>
          </div>
        </header>
        <main className="p-4 sm:p-8">
          <p className="mb-6 rounded-xl bg-gold/20 px-4 py-3 text-xs text-brown">Demonstration admin panel: data is saved in this browser only and sign-in is not production-secure. Signed in as {data.settings.adminName}.</p>
          {tab === "overview" && <Overview go={setTab} />}
          {tab === "products" && <Products />}
          {tab === "categories" && <Categories />}
          {tab === "partners" && <Partners />}
          {tab === "enquiries" && <Enquiries />}
          {tab === "gallery" && <Gallery />}
          {tab === "content" && <SettingsForm title="Website Content" fields={[["heroHeading", "Hero heading"], ["heroSub", "Hero sub-heading"], ["heroDesc", "Hero description", "area"], ["heroImage", "Hero banner image", "image"], ["introText", "Home introduction", "area"], ["aboutText", "About Us content", "area"], ["vision", "Vision", "area"], ["mission", "Mission", "area"], ["philosophy", "Business philosophy", "area"], ["wholesaleIntro", "Wholesale page intro", "area"], ["qualityIntro", "Quality & Sourcing intro", "area"], ["partnersIntro", "Partnership page intro", "area"]]} />}
          {tab === "contact" && <SettingsForm title="Contact Information" fields={[["address", "Company address", "area"], ["phone", "Phone number"], ["email", "Email address"], ["whatsapp", "WhatsApp number (with country code)"], ["instagram", "Instagram URL"]]} />}
          {tab === "settings" && <SettingsForm title="Admin Settings" fields={[["companyName", "Company name"], ["footerText", "Footer content", "area"], ["logoUrl", "Website logo", "image"], ["adminName", "Admin name"], ["adminEmail", "Admin email"], ["adminPassword", "Demo password", "password"]]} />}
        </main>
      </div>
    </div>
  );
}
