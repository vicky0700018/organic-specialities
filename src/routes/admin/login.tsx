import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { useStore } from "@/components/site/store";
import { seo } from "@/components/site/seo";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ ...seo("Admin Login", "Demo admin login."), meta: [...seo("Admin Login", "Demo admin login.").meta, { name: "robots", content: "noindex" }] }),
  component: Login,
});

function Login() {
  const { login, isAdmin, ready, toast } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  useEffect(() => { if (ready && isAdmin) void navigate({ to: "/admin/dashboard" }); }, [ready, isAdmin, navigate]);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (login(email, pw)) { toast("Welcome back"); void navigate({ to: "/admin/dashboard" }); }
    else setErr("Invalid email or password.");
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-forest px-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl bg-card p-8 shadow-elegant sm:p-10">
        <img src="/favicon.svg" alt="" className="h-12 w-12" />
        <h1 className="mt-5 font-display text-3xl">Admin Login</h1>
        <p className="mt-1 text-sm text-muted-foreground">Organic Specialities LLP – demo admin panel</p>
        <div className="mt-8 grid gap-4">
          <label className="lbl">Email<input type="email" className="field" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <label className="lbl">Password<input type="password" className="field" value={pw} onChange={(e) => setPw(e.target.value)} /></label>
          {err && <p className="text-sm text-destructive">{err}</p>}
          <button type="submit" className="btn-primary">Sign In</button>
        </div>
        <p className="mt-6 rounded-xl bg-muted p-3 text-xs text-muted-foreground">Demo only: sign-in is checked in the browser and is not production-secure.</p>
        <Link to="/" className="mt-4 block text-center text-sm text-primary">← Back to website</Link>
      </form>
    </div>
  );
}
