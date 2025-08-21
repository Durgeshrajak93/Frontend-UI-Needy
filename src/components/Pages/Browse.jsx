import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, Package, RefreshCw } from "lucide-react";
import { apiFetch } from "../../utils/apiFetch";
import { ROUTES } from "../../utils/route";
import Loading from "../Common/Loading";

export default function Browse({ apiBase, auth, notify }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState("");

  const filtered = useMemo(() => 
    items.filter(i => [i?.title, i?.category, i?.city].join(" ").toLowerCase().includes(q.toLowerCase())),
    [items, q]
  );

  async function load() {
    setLoading(true);
    try {
      const [d, u] = await Promise.all([
        apiFetch({ base: apiBase, path: ROUTES.donorProducts.list, token: auth?.token }),
        apiFetch({ base: apiBase, path: ROUTES.userProducts.list, token: auth?.token })
      ]);
      setItems([...(Array.isArray(d)? d : d?.data || []), ...(Array.isArray(u)? u : u?.data || [])]);
    } catch (e) {
      notify(e.message || "Failed to load items", "error");
    } finally { setLoading(false); }
  }

  useEffect(() => { load(); }, [apiBase]);

  return (
    <section className="space-y-4">
      {/* search + refresh */}
      {/* cards grid */}
    </section>
  );
}
