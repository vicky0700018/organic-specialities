import { useState, type ReactNode } from "react";
import { readFileAsDataUrl, useStore } from "../site/store";
import { Img } from "../site/ui";

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-deep/60 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div className="animate-fade-up max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-card p-6 shadow-elegant sm:rounded-3xl sm:p-8" onClick={(e) => e.stopPropagation()}>
        <div className="mb-6 flex items-center justify-between gap-4">
          <h3 className="font-display text-2xl">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Confirm({ text, onYes, onNo }: { text: string; onYes: () => void; onNo: () => void }) {
  return (
    <Modal title="Confirm Delete" onClose={onNo}>
      <p className="text-muted-foreground">{text}</p>
      <div className="mt-8 flex justify-end gap-3">
        <button className="btn-ghost" onClick={onNo}>Cancel</button>
        <button className="inline-flex items-center rounded-full bg-destructive px-6 py-3 text-sm font-semibold text-destructive-foreground" onClick={onYes}>Delete</button>
      </div>
    </Modal>
  );
}

export function Actions({ onView, onEdit, onDelete }: { onView?: () => void; onEdit?: () => void; onDelete?: () => void }) {
  const b = "rounded-lg px-3 py-1.5 text-xs font-semibold transition";
  return (
    <div className="flex flex-wrap gap-1.5">
      {onView && <button onClick={onView} className={`${b} bg-muted hover:bg-secondary`}>View</button>}
      {onEdit && <button onClick={onEdit} className={`${b} bg-secondary text-primary hover:bg-sage`}>Edit</button>}
      {onDelete && <button onClick={onDelete} className={`${b} bg-destructive/10 text-destructive hover:bg-destructive/20`}>Delete</button>}
    </div>
  );
}

export function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const { toast } = useStore();
  return (
    <div className="lbl">
      {label}
      <div className="mt-1.5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Img src={value} alt="Preview" className="h-24 w-32 shrink-0 rounded-xl object-cover" />
        <div className="min-w-0 flex-1 space-y-2">
          <input className="field !mt-0" placeholder="/assets/... or https://..." value={value.startsWith("data:") ? "(uploaded image)" : value} onChange={(e) => onChange(e.target.value)} />
          <input type="file" accept="image/*" className="block w-full text-xs file:mr-3 file:rounded-full file:border-0 file:bg-secondary file:px-4 file:py-2 file:text-primary"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              if (f.size > 1.5 * 1024 * 1024) return toast("Please choose an image under 1.5 MB", "error");
              onChange(await readFileAsDataUrl(f));
            }} />
        </div>
      </div>
    </div>
  );
}

export function Text({ label, value, onChange, area = false, type = "text" }: { label: string; value: string; onChange: (v: string) => void; area?: boolean; type?: string }) {
  return (
    <label className="lbl">
      {label}
      {area ? <textarea rows={4} className="field" value={value} onChange={(e) => onChange(e.target.value)} /> : <input type={type} className="field" value={value} onChange={(e) => onChange(e.target.value)} />}
    </label>
  );
}

export function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm font-medium">
      <button type="button" role="switch" aria-checked={value} onClick={() => onChange(!value)} className={`relative h-6 w-11 rounded-full transition ${value ? "bg-primary" : "bg-input"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-card shadow transition-all ${value ? "left-5" : "left-0.5"}`} />
      </button>
      {label}
    </label>
  );
}

export function Panel({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl">{title}</h2>
        {action}
      </div>
      {children}
    </div>
  );
}

export function Search({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return <input aria-label="Search" placeholder="Search..." value={value} onChange={(e) => onChange(e.target.value)} className="field !mt-0 sm:max-w-xs" />;
}

export function useCrud<T>() {
  const [editing, setEditing] = useState<T | null>(null);
  const [viewing, setViewing] = useState<T | null>(null);
  const [deleting, setDeleting] = useState<T | null>(null);
  const [q, setQ] = useState("");
  return { editing, setEditing, viewing, setViewing, deleting, setDeleting, q, setQ };
}

export function Detail({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="divide-y divide-border">
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-1 py-3 sm:grid-cols-[140px_1fr]">
          <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{k}</dt>
          <dd className="break-words text-sm">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
