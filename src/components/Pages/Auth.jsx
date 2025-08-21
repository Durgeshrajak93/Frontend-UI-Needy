import { useEffect, useState } from "react";
import { LogIn, UserPlus, Loader2 } from "lucide-react";
import { apiFetch } from "../../utils/apiFetch";
import { ROUTES } from "../../utils/route";
import { useStickyState } from "../../utils/useStickyState";
import Input from "../Common/Input";
import PasswordInput from "../Common/PasswordInput";

export default function Auth({ apiBase, auth, setAuth, notify }) {
  const [mode, setMode] = useStickyState("needy.auth.mode", "login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [busy, setBusy] = useState(false);

  function up(k,v){ setForm(s=>({ ...s, [k]: v })); }

  async function submit(e){
    e.preventDefault(); setBusy(true);
    try {
      const path = mode === "login" ? ROUTES.user.login : ROUTES.user.register;
      const data = await apiFetch({ base: apiBase, path, method: "POST", data: form });

      // Expect backend to return token + user
      const token = data?.token || data?.accessToken || data?.jwt || "";
      const user = data?.user || data?.data || null;
      setAuth({ token, user });

      notify(mode === "login"? "Logged in" : "Registered");
    } catch(e){ notify(e.message, "error"); }
    finally{ setBusy(false); }
  }

  useEffect(()=>{
    (async ()=>{
      if (!auth?.token) return;
      try {
        const me = await apiFetch({ base: apiBase, path: ROUTES.user.me, token: auth.token });
        if (me) setAuth(s => ({ ...s, user: me.user || me.data || me }));
      } catch {}
    })();
  }, [auth?.token]);

  return (
    <section className="max-w-md">
      <div className="mb-3 flex items-center gap-2">
        <button 
          onClick={()=>setMode("login")} 
          className={`px-3 py-2 rounded-xl border ${mode==="login"? "bg-black text-white" : "bg-white"}`}
        >
          <LogIn className="h-4 w-4 inline mr-1"/> Login
        </button>
        <button 
          onClick={()=>setMode("register")} 
          className={`px-3 py-2 rounded-xl border ${mode==="register"? "bg-black text-white" : "bg-white"}`}
        >
          <UserPlus className="h-4 w-4 inline mr-1"/> Sign up
        </button>
      </div>

      <form onSubmit={submit} className="bg-white rounded-2xl border p-4 shadow-sm space-y-3">
        {mode === "register" && <Input label="Name" value={form.name} onChange={(v)=>up("name", v)} required />}
        <Input label="Email" type="email" value={form.email} onChange={(v)=>up("email", v)} required />
        <PasswordInput label="Password" value={form.password} onChange={(v)=>up("password", v)} required />

        <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-black text-white px-3 py-2 disabled:opacity-50">
          {busy? <Loader2 className="h-4 w-4 animate-spin"/> : <LogIn className="h-4 w-4"/>}
          {mode==="login"? "Login" : "Create account"}
        </button>
      </form>

      {auth?.user && (
        <div className="mt-4 text-sm text-slate-600">
          Logged in as <span className="font-medium">{auth.user.name || auth.user.email || "User"}</span>
        </div>
      )}
    </section>
  );
}
