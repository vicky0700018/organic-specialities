import { useState, type FormEvent } from "react";
import { useStore, uid } from "./store";

const TYPES = ["Wholesale Enquiry", "Bulk Order", "Distributor Partnership", "Retailer Partnership", "Supplier Collaboration", "General Enquiry"];

export function EnquiryForm({ defaultType = "General Enquiry", defaultProduct = "" }: { defaultType?: string; defaultProduct?: string }) {
  const { data, update, toast } = useStore();
  const empty = { fullName: "", company: "", email: "", phone: "", type: defaultType, product: defaultProduct, message: "" };
  const [f, setF] = useState(empty);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const set = (k: keyof typeof empty, v: string) => setF({ ...f, [k]: v });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!f.fullName.trim() || !f.email.trim() || !f.message.trim()) return setErr("Please fill in your name, email and message.");
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr("Please enter a valid email address.");
    if (f.phone && !/^[+\d\s-]{7,15}$/.test(f.phone)) return setErr("Please enter a valid phone number.");
    setErr("");
    update(
      (d) => ({ ...d, enquiries: [{ id: uid(), date: new Date().toISOString(), status: "Pending", ...f }, ...d.enquiries] }),
      `New enquiry from ${f.fullName}`,
    );
    toast("Enquiry submitted successfully");
    setDone(true);
    setF(empty);
  };

  const inp = "field";
  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" noValidate>
      <label className="lbl">Full Name *<input className={inp} value={f.fullName} onChange={(e) => set("fullName", e.target.value)} maxLength={100} /></label>
      <label className="lbl">Company Name<input className={inp} value={f.company} onChange={(e) => set("company", e.target.value)} maxLength={100} /></label>
      <label className="lbl">Email Address *<input type="email" className={inp} value={f.email} onChange={(e) => set("email", e.target.value)} maxLength={150} /></label>
      <label className="lbl">Phone Number<input className={inp} value={f.phone} onChange={(e) => set("phone", e.target.value)} maxLength={15} /></label>
      <label className="lbl">Enquiry Type
        <select className={inp} value={f.type} onChange={(e) => set("type", e.target.value)}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
      </label>
      <label className="lbl">Product Interest
        <select className={inp} value={f.product} onChange={(e) => set("product", e.target.value)}>
          <option value="">Select a product or category</option>
          {data.categories.map((c) => <option key={c.id}>{c.name}</option>)}
          {data.products.map((p) => <option key={p.id}>{p.name}</option>)}
        </select>
      </label>
      <label className="lbl sm:col-span-2">Message *<textarea rows={5} className={inp} value={f.message} onChange={(e) => set("message", e.target.value)} maxLength={2000} /></label>
      {err && <p className="text-sm text-destructive sm:col-span-2">{err}</p>}
      {done && <p className="rounded-lg bg-secondary px-4 py-3 text-sm text-primary sm:col-span-2">Thank you! Your enquiry has been recorded.</p>}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn-primary">Submit Enquiry</button>
        <p className="text-xs text-muted-foreground">Demo notice: enquiries are saved in this browser only. No email or server submission takes place.</p>
      </div>
    </form>
  );
}
