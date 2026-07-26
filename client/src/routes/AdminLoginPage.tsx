import { useNavigate } from "react-router-dom";
import { useState, type FormEvent } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { login } from "@/lib/api";

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await login(email, password);
      localStorage.setItem("token", data.token);
      localStorage.setItem("admin", JSON.stringify(data.admin));
      navigate("/admin/dashboard");
    } catch {
      setError("Invalid credentials. Please check your email and password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink text-white grid place-items-center px-4 relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "repeating-linear-gradient(45deg, transparent 0 20px, rgba(255,255,255,0.4) 20px 21px)" }} />
      <div className="relative w-full max-w-md">
        <div className="flex justify-center mb-8"><Logo variant="light" /></div>
        <div className="bg-ink-soft border border-ink-line rounded-md p-8">
          <h1 className="font-display text-2xl font-bold text-white">Admin sign in</h1>
          <p className="mt-1 text-sm text-white/60">Access the internal inquiry dashboard.</p>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            {error && (
              <div className="flex items-start gap-2 border border-destructive/40 bg-destructive/10 text-destructive-foreground rounded-sm p-3 text-sm">
                <AlertCircle className="h-4 w-4 mt-0.5 shrink-0 text-destructive" />
                <div><div className="font-semibold text-destructive">Invalid credentials</div><div className="text-xs text-white/70 mt-0.5">{error}</div></div>
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-white/70 mb-1.5">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="admin@kdralsaluation.com" className="w-full h-11 bg-ink border border-ink-line rounded-sm px-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-amber-brand" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-white/70 mb-1.5">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" className="w-full h-11 bg-ink border border-ink-line rounded-sm px-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-amber-brand" />
            </div>
            <button type="submit" disabled={loading} className="w-full bg-amber-brand text-ink font-semibold py-3 rounded-sm hover:brightness-95 transition text-sm disabled:opacity-50 flex items-center justify-center">
              {loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Log in
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
