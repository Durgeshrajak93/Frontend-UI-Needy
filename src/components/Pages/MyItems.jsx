import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { apiFetch } from "../../utils/apiFetch";
import { ROUTES } from "../../utils/route";
import Loading from "../Common/Loading";

export default function MyItems({ apiBase, auth, notify }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  async function load(){
    setLoading(true);
    try {
      const [d, u] = await Promise.all([
        apiFetch({ base: apiBase, path: ROUTES.donorProducts.list + "?mine=1", token: auth?.token }),
        apiFetch({ base: apiBase, path: ROUTES.userProducts.list + "?mine=1", token: auth?.token })
      ]);
      setItems([
        ...(Array.isArray(d)? d : d?.data || []), 
        ...(Array.isArray(u)? u : u?.data || [])
      ]);
    } catch(e){ notify(e.message, "error"); }
    finally { setLoading(false); }
  }

  useEffect(()=>{ load(); }, [apiBase, auth?.token]);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">My Items</h2>
        <button 
          onClick={load} 
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border bg-white hover:bg-slate-50"
        >
          <RefreshCw className="h-4 w-4"/>Refresh
        </button>
      </div>

      {loading ? <Loading/> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((it, idx)=> (
            <div key={it._id || idx} className="rounded-2xl border bg-white p-4 shadow-sm">
              <div className="font-medium">{it.title || it.name || "Untitled"}</div>
              <div className="text-xs text-slate-500">{it.category || it.type || "General"}</div>
              <p className="text-sm text-slate-600 mt-3 line-clamp-3">
                {it.description || it.desc || "No description"}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
