import { useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { apiFetch } from "../../utils/apiFetch";
import { ROUTES } from "../../utils/route";
import Input from "../Common/Input";

export default function Request({ apiBase, auth, notify }) {
  const [form, setForm] = useState({ title: "", details: "", city: "" });
  const [busy, setBusy] = useState(false);
  function up(k,v){ setForm(s=>({ ...s, [k]: v })); }

  async function submit(e){
    e.preventDefault(); setBusy(true);
    try {
      await apiFetch({ base: apiBase, path: ROUTES.requests.create, method: "POST", data: form, token: auth?.token });
      setForm({ title: "", details: "", city: ""});
      notify("Request submitted");
    } catch(e){ notify(e.message, "error"); }
    finally{ setBusy(false); }
  }

  return (
    <section className="max-w-xl">
      <h2 className="font-semibold text-lg mb-3">Request an Item</h2>
      <form onSubmit={submit} className="bg-white rounded-2xl border p-4 shadow-sm space-y-3">
        <Input label="What do you need?" value={form.title} onChange={(v)=>up("title", v)} required />
        <Input label="Details" value={form.details} onChange={(v)=>up("details", v)} textarea />
        <Input label="City" value={form.city} onChange={(v)=>up("city", v)} />
        <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-black text-white px-3 py-2 disabled:opacity-50">
          {busy? <Loader2 className="h-4 w-4 animate-spin"/> : <Send className="h-4 w-4"/>} Submit
        </button>
      </form>
    </section>
  );
}
