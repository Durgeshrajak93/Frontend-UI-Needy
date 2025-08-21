import { useState } from "react";
import { Plus, Loader2 } from "lucide-react";
import { apiFetch } from "../../utils/apiFetch";
import { ROUTES } from "../../utils/route";
import Input from "../Common/Input";

export default function Donate({ apiBase, auth, notify }) {
  const [form, setForm] = useState({ title: "", description: "", category: "", city: "", quantity: 1 });
  const [busy, setBusy] = useState(false);

  function up(k, v) { setForm(s => ({ ...s, [k]: v })); }

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await apiFetch({ base: apiBase, path: ROUTES.donorProducts.create, method: "POST", data: form, token: auth?.token });
      setForm({ title: "", description: "", category: "", city: "", quantity: 1 });
      notify("Donation posted");
    } catch (e) { notify(e.message, "error"); }
    finally { setBusy(false); }
  }

  return (
    <section className="max-w-xl">
      <h2 className="font-semibold text-lg mb-3">Donate an Item</h2>
      <form onSubmit={submit} className="bg-white rounded-2xl border p-4 shadow-sm space-y-3">
        <Input label="Title" value={form.title} onChange={(v)=>up("title", v)} required />
        <Input label="Description" value={form.description} onChange={(v)=>up("description", v)} textarea />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input label="Category" value={form.category} onChange={(v)=>up("category", v)} />
          <Input label="City" value={form.city} onChange={(v)=>up("city", v)} />
        </div>
        <Input label="Quantity" type="number" min={1} value={form.quantity} onChange={(v)=>up("quantity", Number(v))} />
        <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-black text-white px-3 py-2 disabled:opacity-50">
          {busy? <Loader2 className="h-4 w-4 animate-spin"/> : <Plus className="h-4 w-4"/>} Post Donation
        </button>
      </form>
    </section>
  );
}
