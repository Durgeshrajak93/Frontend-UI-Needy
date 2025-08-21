import { useEffect, useState } from "react";
import { apiFetch } from "../../utils/apiFetch";
import { ROUTES } from "../../utils/route";
import Loading from "../Common/Loading";

export default function Admin({ apiBase, auth, notify }) {
  const [stats, setStats] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  async function load(){
    setLoading(true);
    try {
      const [s, list] = await Promise.all([
        apiFetch({ base: apiBase, path: ROUTES.admin.stats, token: auth?.token }),
        apiFetch({ base: apiBase, path: ROUTES.admin.items, token: auth?.token })
      ]);
      setStats(s?.data || s);
      setItems(Array.isArray(list)? list : list?.data || []);
    } catch(e) { notify(e.message, "error"); }
    finally { setLoading(false); }
  }

  useEffect(()=>{ load(); }, [apiBase]);

  async function action(id, kind){
    try {
      const path = kind === "approve"? ROUTES.admin.approve(id) : ROUTES.admin.reject(id);
      await apiFetch({ base: apiBase, path, method: "POST", token: auth?.token });
      notify(kind === "approve"? "Approved" : "Rejected");
      setItems(prev => prev.filter(x => (x._id || x.id) !== id));
    } catch(e){ notify(e.message, "error"); }
  }

  return (
    <section className="space-y-4">
      {loading && <Loading/>}

      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.entries(stats).map(([k,v]) => (
            <div key={k} className="rounded-2xl border bg-white p-4 shadow-sm">
              <div className="text-xs text-slate-500">{k}</div>
              <div className="text-2xl font-semibold">{v}</div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((it) => (
          <div key={it._id || it.id} className="rounded-2xl border bg-white p-4 shadow-sm">
            <div className="font-medium">{it.title || it.name || "Untitled"}</div>
            <p className="text-sm text-slate-600 mt-2 line-clamp-3">{it.description || "No description"}</p>
            <div className="mt-3 flex items-center gap-2">
              <button 
                onClick={()=>action(it._id || it.id, "approve")} 
                className="px-3 py-2 rounded-xl bg-emerald-600 text-white"
              >
                Approve
              </button>
              <button 
                onClick={()=>action(it._id || it.id, "reject")} 
                className="px-3 py-2 rounded-xl bg-red-600 text-white"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
