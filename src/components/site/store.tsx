import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { defaultData, type SiteData } from "./data";

const KEY = "os-site-data-v1";
const SESSION = "os-admin-session";

type Toast = { id: number; text: string; kind: "success" | "error" };
type Ctx = {
  data: SiteData;
  update: (fn: (d: SiteData) => SiteData, activity?: string) => void;
  reset: () => void;
  toast: (text: string, kind?: "success" | "error") => void;
  isAdmin: boolean;
  ready: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
};

const StoreCtx = createContext<Ctx | null>(null);

export const uid = () => Math.random().toString(36).slice(2, 10);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(defaultData);
  const [ready, setReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<SiteData>;
        setData({ ...defaultData, ...saved, settings: { ...defaultData.settings, ...(saved.settings ?? {}) } });
      }
      setIsAdmin(sessionStorage.getItem(SESSION) === "1");
    } catch {
      /* ignore corrupted storage */
    }
    setReady(true);
  }, []);

  const toast = useCallback((text: string, kind: "success" | "error" = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const persist = useCallback(
    (next: SiteData) => {
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        toast("Browser storage is full. Try a smaller image.", "error");
      }
    },
    [toast],
  );

  const update = useCallback(
    (fn: (d: SiteData) => SiteData, activity?: string) => {
      setData((d) => {
        let next = fn(d);
        if (activity) {
          next = { ...next, activity: [{ id: uid(), date: new Date().toISOString(), text: activity }, ...next.activity].slice(0, 30) };
        }
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const value = useMemo<Ctx>(
    () => ({
      data,
      update,
      toast,
      ready,
      isAdmin,
      reset: () => {
        localStorage.removeItem(KEY);
        setData(defaultData);
      },
      login: (email, password) => {
        const ok =
          email.trim().toLowerCase() === data.settings.adminEmail.toLowerCase() &&
          password === data.settings.adminPassword;
        if (ok) {
          sessionStorage.setItem(SESSION, "1");
          setIsAdmin(true);
        }
        return ok;
      },
      logout: () => {
        sessionStorage.removeItem(SESSION);
        setIsAdmin(false);
      },
    }),
    [data, update, toast, ready, isAdmin],
  );

  return (
    <StoreCtx.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed left-1/2 top-5 z-[100] flex -translate-x-1/2 flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`animate-fade-up rounded-full px-5 py-2.5 text-sm font-medium shadow-elegant ${
              t.kind === "success" ? "bg-primary text-primary-foreground" : "bg-destructive text-destructive-foreground"
            }`}
          >
            {t.text}
          </div>
        ))}
      </div>
    </StoreCtx.Provider>
  );
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore outside StoreProvider");
  return c;
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result));
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}
