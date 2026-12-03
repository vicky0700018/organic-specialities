import { useState } from "react";
import { useStore, uid } from "../site/store";
import { Img } from "../site/ui";
import type { Category, EnquiryStatus, GalleryItem, Partner, Product, Settings, Enquiry } from "../site/data";
import { Actions, Confirm, Detail, ImageField, Modal, Panel, Search, Text, Toggle, useCrud } from "./kit";

const th = "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground";
const td = "px-4 py-3 align-middle text-sm";
const addBtn = (label: string, onClick: () => void) => <button onClick={onClick} className="btn-primary !py-2.5">+ {label}</button>;

export function Overview({ go }: { go: (t: string) => void }) {
  const { data } = useStore();
  const stats = [
    ["Total Products", data.products.length], ["Total Categories", data.categories.length],
    ["Total Enquiries", data.enquiries.length], ["Pending Enquiries", data.enquiries.filter((e) => e.status === "Pending").length],
  ] as const;
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(([k, v], i) => (
          <div key={k} className={`rounded-2xl p-5 ${i === 0 ? "bg-gradient-forest text-cream" : "border border-border bg-card"}`}>
            <p className={`text-xs font-semibold uppercase tracking-wider ${i === 0 ? "text-gold" : "text-muted-foreground"}`}>{k}</p>
            <p className="mt-2 font-display text-4xl">{v}</p>
          </div>
        ))}
      </div>
      <Panel title="Quick Actions">
        <div className="flex flex-wrap gap-2">
          {[["products", "Add Product"], ["categories", "Manage Categories"], ["enquiries", "View Enquiries"], ["content", "Edit Website Content"], ["contact", "Update Contact Info"], ["gallery", "Manage Gallery"]].map(([t, l]) => (
            <button key={t} onClick={() => go(t ?? "")} className="btn-ghost !py-2">{l}</button>
          ))}
        </div>
      </Panel>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Recent Enquiries">
          {data.enquiries.length === 0 ? <p className="text-sm text-muted-foreground">No enquiries yet.</p> : (
            <ul className="divide-y divide-border">
              {data.enquiries.slice(0, 5).map((e) => (
                <li key={e.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span className="min-w-0 truncate"><b>{e.fullName}</b> · {e.type}</span><Status s={e.status} />
                </li>
              ))}
            </ul>
          )}
        </Panel>
        <Panel title="Recent Activity">
          {data.activity.length === 0 ? <p className="text-sm text-muted-foreground">No activity yet.</p> : (
            <ul className="space-y-3">
              {data.activity.slice(0, 8).map((a) => (
                <li key={a.id} className="flex gap-3 text-sm"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-leaf" /><span className="min-w-0">{a.text}<span className="block text-xs text-muted-foreground">{new Date(a.date).toLocaleString()}</span></span></li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}

function Status({ s }: { s: EnquiryStatus }) {
  const c = s === "Pending" ? "bg-gold/25 text-brown" : s === "Contacted" ? "bg-secondary text-primary" : "bg-primary text-primary-foreground";
  return <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${c}`}>{s}</span>;
}

function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[640px]">
        <thead className="bg-muted"><tr>{head.map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-border">{children}</tbody>
      </table>
    </div>
  );
}

const blankProduct = (cat: string): Product => ({ id: "", name: "", categoryId: cat, description: "", image: "", available: true, featured: false, price: "" });

export function Products() {
  const { data, update, toast } = useStore();
  const c = useCrud<Product>();
  const [cat, setCat] = useState("all");
  const list = data.products.filter((p) => (cat === "all" || p.categoryId === cat) && p.name.toLowerCase().includes(c.q.toLowerCase()));
  const catName = (id: string) => data.categories.find((x) => x.id === id)?.name ?? "—";
  const save = (p: Product) => {
    if (!p.name.trim()) return toast("Product name is required", "error");
    const isNew = !p.id;
    update((d) => ({ ...d, products: isNew ? [{ ...p, id: uid() }, ...d.products] : d.products.map((x) => (x.id === p.id ? p : x)) }), `${isNew ? "Added" : "Updated"} product "${p.name}"`);
    toast(isNew ? "Product added" : "Product updated");
    c.setEditing(null);
  };
  return (
    <Panel title="Manage Products" action={addBtn("Add Product", () => c.setEditing(blankProduct(data.categories[0]?.id ?? "")))}>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <Search value={c.q} onChange={c.setQ} />
        <select aria-label="Filter by category" className="field !mt-0 sm:max-w-xs" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="all">All categories</option>{data.categories.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
      </div>
      <Table head={["Product", "Category", "Status", "Featured", "Actions"]}>
        {list.map((p) => (
          <tr key={p.id}>
            <td className={td}><div className="flex items-center gap-3"><Img src={p.image} alt="" className="h-10 w-12 shrink-0 rounded-lg object-cover" /><span className="font-medium">{p.name}</span></div></td>
            <td className={td}>{catName(p.categoryId)}</td>
            <td className={td}>{p.available ? "Available" : "On Request"}</td>
            <td className={td}>{p.featured ? "★ Yes" : "No"}</td>
            <td className={td}><Actions onView={() => c.setViewing(p)} onEdit={() => c.setEditing(p)} onDelete={() => c.setDeleting(p)} /></td>
          </tr>
        ))}
      </Table>
      {c.editing && <ProductForm initial={c.editing} onSave={save} onClose={() => c.setEditing(null)} />}
      {c.viewing && (
        <Modal title={c.viewing.name} onClose={() => c.setViewing(null)}>
          <Img src={c.viewing.image} alt="" className="mb-4 aspect-video w-full rounded-xl object-cover" />
          <Detail rows={[["Category", catName(c.viewing.categoryId)], ["Description", c.viewing.description], ["Availability", c.viewing.available ? "Available" : "On Request"], ["Featured", c.viewing.featured ? "Yes" : "No"], ["Price", c.viewing.price || "Not shown"]]} />
        </Modal>
      )}
      {c.deleting && <Confirm text={`Delete "${c.deleting.name}"? This cannot be undone.`} onNo={() => c.setDeleting(null)} onYes={() => {
        const d0 = c.deleting!;
        update((d) => ({ ...d, products: d.products.filter((x) => x.id !== d0.id) }), `Deleted product "${d0.name}"`);
        toast("Product deleted"); c.setDeleting(null);
      }} />}
    </Panel>
  );
}

function ProductForm({ initial, onSave, onClose }: { initial: Product; onSave: (p: Product) => void; onClose: () => void }) {
  const { data } = useStore();
  const [p, setP] = useState(initial);
  return (
    <Modal title={initial.id ? "Edit Product" : "Add Product"} onClose={onClose}>
      <div className="grid gap-4">
        <Text label="Product name *" value={p.name} onChange={(v) => setP({ ...p, name: v })} />
        <label className="lbl">Category
          <select className="field" value={p.categoryId} onChange={(e) => setP({ ...p, categoryId: e.target.value })}>{data.categories.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
        </label>
        <Text area label="Description" value={p.description} onChange={(v) => setP({ ...p, description: v })} />
        <Text label="Price (optional, leave empty to hide)" value={p.price} onChange={(v) => setP({ ...p, price: v })} />
        <ImageField label="Product image" value={p.image} onChange={(v) => setP({ ...p, image: v })} />
        <div className="flex flex-wrap gap-6"><Toggle label="Available" value={p.available} onChange={(v) => setP({ ...p, available: v })} /><Toggle label="Featured" value={p.featured} onChange={(v) => setP({ ...p, featured: v })} /></div>
        <div className="flex justify-end gap-3"><button className="btn-ghost" onClick={onClose}>Cancel</button><button className="btn-primary" onClick={() => onSave(p)}>Save Product</button></div>
      </div>
    </Modal>
  );
}

export function Categories() {
  const { data, update, toast } = useStore();
  const c = useCrud<Category>();
  const list = data.categories.filter((x) => x.name.toLowerCase().includes(c.q.toLowerCase()));
  const [form, setForm] = useState<Category | null>(null);
  const open = (x: Category) => { setForm(x); c.setEditing(x); };
  const save = () => {
    if (!form || !form.name.trim()) return toast("Category name is required", "error");
    const isNew = !form.id;
    update((d) => ({ ...d, categories: isNew ? [...d.categories, { ...form, id: uid() }] : d.categories.map((x) => (x.id === form.id ? form : x)) }), `${isNew ? "Added" : "Updated"} category "${form.name}"`);
    toast(isNew ? "Category added" : "Category updated"); c.setEditing(null);
  };
  return (
    <Panel title="Manage Categories" action={addBtn("Add Category", () => open({ id: "", name: "", description: "", image: "" }))}>
      <div className="mb-4"><Search value={c.q} onChange={c.setQ} /></div>
      <Table head={["Category", "Products", "Actions"]}>
        {list.map((x) => (
          <tr key={x.id}>
            <td className={td}><div className="flex items-center gap-3"><Img src={x.image} alt="" className="h-10 w-12 shrink-0 rounded-lg object-cover" /><span className="font-medium">{x.name}</span></div></td>
            <td className={td}>{data.products.filter((p) => p.categoryId === x.id).length}</td>
            <td className={td}><Actions onView={() => c.setViewing(x)} onEdit={() => open(x)} onDelete={() => c.setDeleting(x)} /></td>
          </tr>
        ))}
      </Table>
      {c.editing && form && (
        <Modal title={form.id ? "Edit Category" : "Add Category"} onClose={() => c.setEditing(null)}>
          <div className="grid gap-4">
            <Text label="Name *" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            <Text area label="Description" value={form.description} onChange={(v) => setForm({ ...form, description: v })} />
            <ImageField label="Category image" value={form.image} onChange={(v) => setForm({ ...form, image: v })} />
            <div className="flex justify-end gap-3"><button className="btn-ghost" onClick={() => c.setEditing(null)}>Cancel</button><button className="btn-primary" onClick={save}>Save Category</button></div>
          </div>
        </Modal>
      )}
      {c.viewing && <Modal title={c.viewing.name} onClose={() => c.setViewing(null)}><Img src={c.viewing.image} alt="" className="mb-4 aspect-video w-full rounded-xl object-cover" /><p className="text-muted-foreground">{c.viewing.description}</p></Modal>}
      {c.deleting && <Confirm text={`Delete category "${c.deleting.name}"? Its products will stay but show no category.`} onNo={() => c.setDeleting(null)} onYes={() => {
        const d0 = c.deleting!;
        update((d) => ({ ...d, categories: d.categories.filter((x) => x.id !== d0.id) }), `Deleted category "${d0.name}"`);
        toast("Category deleted"); c.setDeleting(null);
      }} />}
    </Panel>
  );
}

export function Partners() {
  const { data, update, toast } = useStore();
  const c = useCrud<Partner>();
  const [form, setForm] = useState<Partner | null>(null);
  const open = (x: Partner) => { setForm(x); c.setEditing(x); };
  const save = () => {
    if (!form || !form.name.trim()) return toast("Partner name is required", "error");
    const isNew = !form.id;
    update((d) => ({ ...d, partners: isNew ? [...d.partners, { ...form, id: uid() }] : d.partners.map((x) => (x.id === form.id ? form : x)) }), `${isNew ? "Added" : "Updated"} partner "${form.name}"`);
    toast(isNew ? "Partner added" : "Partner updated"); c.setEditing(null);
  };
  const list = data.partners.filter((x) => x.name.toLowerCase().includes(c.q.toLowerCase()));
  return (
    <Panel title="Manage Partners" action={addBtn("Add Partner", () => open({ id: "", name: "", role: "Designated Partner", bio: "", photo: "" }))}>
      <div className="mb-4"><Search value={c.q} onChange={c.setQ} /></div>
      <Table head={["Name", "Role", "Actions"]}>
        {list.map((x) => (
          <tr key={x.id}><td className={`${td} font-medium`}>{x.name}</td><td className={td}>{x.role}</td>
            <td className={td}><Actions onView={() => c.setViewing(x)} onEdit={() => open(x)} onDelete={() => c.setDeleting(x)} /></td></tr>
        ))}
      </Table>
      {c.editing && form && (
        <Modal title={form.id ? "Edit Partner" : "Add Partner"} onClose={() => c.setEditing(null)}>
          <div className="grid gap-4">
            <Text label="Name *" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            <Text label="Role" value={form.role} onChange={(v) => setForm({ ...form, role: v })} />
            <Text area label="Short bio" value={form.bio} onChange={(v) => setForm({ ...form, bio: v })} />
            <ImageField label="Photo (optional)" value={form.photo} onChange={(v) => setForm({ ...form, photo: v })} />
            {form.photo && <button className="self-start text-xs text-destructive" onClick={() => setForm({ ...form, photo: "" })}>Remove photo</button>}
            <div className="flex justify-end gap-3"><button className="btn-ghost" onClick={() => c.setEditing(null)}>Cancel</button><button className="btn-primary" onClick={save}>Save Partner</button></div>
          </div>
        </Modal>
      )}
      {c.viewing && <Modal title={c.viewing.name} onClose={() => c.setViewing(null)}><Detail rows={[["Role", c.viewing.role], ["Bio", c.viewing.bio], ["Photo", c.viewing.photo ? "Added" : "Not added"]]} /></Modal>}
      {c.deleting && <Confirm text={`Delete partner "${c.deleting.name}"?`} onNo={() => c.setDeleting(null)} onYes={() => {
        const d0 = c.deleting!;
        update((d) => ({ ...d, partners: d.partners.filter((x) => x.id !== d0.id) }), `Deleted partner "${d0.name}"`);
        toast("Partner deleted"); c.setDeleting(null);
      }} />}
    </Panel>
  );
}

export function Enquiries() {
  const { data, update, toast } = useStore();
  const c = useCrud<Enquiry>();
  const [st, setSt] = useState("all");
  const list = data.enquiries.filter((e) => (st === "all" || e.status === st) && (e.fullName + e.email + e.company).toLowerCase().includes(c.q.toLowerCase()));
  const setStatus = (e: Enquiry, s: EnquiryStatus) => {
    update((d) => ({ ...d, enquiries: d.enquiries.map((x) => (x.id === e.id ? { ...x, status: s } : x)) }), `Marked enquiry from ${e.fullName} as ${s}`);
    toast(`Marked as ${s}`);
    if (c.viewing?.id === e.id) c.setViewing({ ...e, status: s });
  };
  return (
    <Panel title="Manage Enquiries">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <Search value={c.q} onChange={c.setQ} />
        <select aria-label="Filter by status" className="field !mt-0 sm:max-w-xs" value={st} onChange={(e) => setSt(e.target.value)}>
          <option value="all">All statuses</option><option>Pending</option><option>Contacted</option><option>Completed</option>
        </select>
      </div>
      {data.enquiries.length === 0 ? <p className="py-10 text-center text-sm text-muted-foreground">No enquiries yet. Submissions from the Contact and Wholesale pages appear here.</p> : (
        <Table head={["Name", "Type", "Date", "Status", "Change Status", "Actions"]}>
          {list.map((e) => (
            <tr key={e.id}>
              <td className={td}><b>{e.fullName}</b><span className="block text-xs text-muted-foreground">{e.email}</span></td>
              <td className={td}>{e.type}</td>
              <td className={td}>{new Date(e.date).toLocaleDateString()}</td>
              <td className={td}><Status s={e.status} /></td>
              <td className={td}>
                <select aria-label="Change status" className="rounded-lg border border-input bg-card px-2 py-1 text-xs" value={e.status} onChange={(ev) => setStatus(e, ev.target.value as EnquiryStatus)}>
                  <option>Pending</option><option>Contacted</option><option>Completed</option>
                </select>
              </td>
              <td className={td}><Actions onView={() => c.setViewing(e)} onDelete={() => c.setDeleting(e)} /></td>
            </tr>
          ))}
        </Table>
      )}
      {c.viewing && (
        <Modal title="Enquiry Details" onClose={() => c.setViewing(null)}>
          <Detail rows={[["Name", c.viewing.fullName], ["Company", c.viewing.company || "—"], ["Email", c.viewing.email], ["Phone", c.viewing.phone || "—"], ["Type", c.viewing.type], ["Product", c.viewing.product || "—"], ["Message", c.viewing.message], ["Date", new Date(c.viewing.date).toLocaleString()], ["Status", <Status key="s" s={c.viewing.status} />]]} />
          <div className="mt-6 flex flex-wrap gap-2">
            {(["Pending", "Contacted", "Completed"] as const).map((s) => <button key={s} onClick={() => setStatus(c.viewing!, s)} className="btn-ghost !py-2">Mark as {s}</button>)}
          </div>
        </Modal>
      )}
      {c.deleting && <Confirm text={`Delete enquiry from "${c.deleting.fullName}"?`} onNo={() => c.setDeleting(null)} onYes={() => {
        const d0 = c.deleting!;
        update((d) => ({ ...d, enquiries: d.enquiries.filter((x) => x.id !== d0.id) }), `Deleted enquiry from ${d0.fullName}`);
        toast("Enquiry deleted"); c.setDeleting(null);
      }} />}
    </Panel>
  );
}

export function Gallery() {
  const { data, update, toast } = useStore();
  const c = useCrud<GalleryItem>();
  const [form, setForm] = useState<GalleryItem | null>(null);
  const open = (x: GalleryItem) => { setForm(x); c.setEditing(x); };
  const save = () => {
    if (!form || !form.title.trim() || !form.image) return toast("Title and image are required", "error");
    const isNew = !form.id;
    update((d) => ({ ...d, gallery: isNew ? [{ ...form, id: uid() }, ...d.gallery] : d.gallery.map((x) => (x.id === form.id ? form : x)) }), `${isNew ? "Added" : "Updated"} gallery image "${form.title}"`);
    toast(isNew ? "Image added" : "Image updated"); c.setEditing(null);
  };
  return (
    <Panel title="Manage Gallery" action={addBtn("Add Image", () => open({ id: "", title: "", caption: "", image: "" }))}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.gallery.map((g) => (
          <div key={g.id} className="overflow-hidden rounded-xl border border-border">
            <Img src={g.image} alt={g.title} className="aspect-video w-full object-cover" />
            <div className="p-4"><p className="font-medium">{g.title}</p><p className="mb-3 text-xs text-muted-foreground">{g.caption}</p>
              <Actions onView={() => c.setViewing(g)} onEdit={() => open(g)} onDelete={() => c.setDeleting(g)} /></div>
          </div>
        ))}
      </div>
      {c.editing && form && (
        <Modal title={form.id ? "Edit Image" : "Add Image"} onClose={() => c.setEditing(null)}>
          <div className="grid gap-4">
            <Text label="Title *" value={form.title} onChange={(v) => setForm({ ...form, title: v })} />
            <Text label="Caption" value={form.caption} onChange={(v) => setForm({ ...form, caption: v })} />
            <ImageField label="Image *" value={form.image} onChange={(v) => setForm({ ...form, image: v })} />
            <div className="flex justify-end gap-3"><button className="btn-ghost" onClick={() => c.setEditing(null)}>Cancel</button><button className="btn-primary" onClick={save}>Save Image</button></div>
          </div>
        </Modal>
      )}
      {c.viewing && <Modal title={c.viewing.title} onClose={() => c.setViewing(null)}><Img src={c.viewing.image} alt="" className="w-full rounded-xl" /><p className="mt-3 text-muted-foreground">{c.viewing.caption}</p></Modal>}
      {c.deleting && <Confirm text={`Delete image "${c.deleting.title}"?`} onNo={() => c.setDeleting(null)} onYes={() => {
        const d0 = c.deleting!;
        update((d) => ({ ...d, gallery: d.gallery.filter((x) => x.id !== d0.id) }), `Deleted gallery image "${d0.title}"`);
        toast("Image deleted"); c.setDeleting(null);
      }} />}
    </Panel>
  );
}

type Field = [keyof Settings, string, ("text" | "area" | "image" | "password")?];
export function SettingsForm({ title, fields }: { title: string; fields: Field[] }) {
  const { data, update, toast } = useStore();
  const [s, setS] = useState(data.settings);
  const save = () => {
    if (!s.adminEmail.trim() || s.adminPassword.length < 6) return toast("Admin email and a password of at least 6 characters are required", "error");
    update((d) => ({ ...d, settings: s }), `Updated ${title}`);
    toast("Changes saved and live on the website");
  };
  return (
    <Panel title={title} action={<button className="btn-primary !py-2.5" onClick={save}>Save Changes</button>}>
      <div className="grid gap-5 md:grid-cols-2">
        {fields.map(([k, label, kind]) => (
          <div key={k} className={kind === "area" || kind === "image" ? "md:col-span-2" : ""}>
            {kind === "image" ? <ImageField label={label} value={s[k]} onChange={(v) => setS({ ...s, [k]: v })} />
              : <Text label={label} type={kind === "password" ? "password" : "text"} area={kind === "area"} value={s[k]} onChange={(v) => setS({ ...s, [k]: v })} />}
          </div>
        ))}
      </div>
      <div className="mt-6 flex justify-end"><button className="btn-primary" onClick={save}>Save Changes</button></div>
    </Panel>
  );
}
