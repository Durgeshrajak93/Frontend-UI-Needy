import { motion } from "framer-motion";
import { Search, Plus, Send, Layers, UserPlus, Shield, LogOut } from "lucide-react";
import TabBtn from "./TabBtn";

export default function Header({ apiBase, setApiBase, tab, setTab, auth, signOut, notify }) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            className="h-9 w-9 rounded-2xl bg-black text-white grid place-items-center font-bold"
          >
            N
          </motion.div>
          <div className="font-semibold">Needy – Donations & Requests</div>
        </div>

        {/* API base input (hidden on small screens) */}
        <div className="hidden sm:flex items-center gap-2 text-sm">
          <input 
            value={apiBase} 
            onChange={(e) => setApiBase(e.target.value)} 
            placeholder="API Base (http://localhost:3000)" 
            className="px-3 py-2 w-72 rounded-xl border outline-none focus:ring-2 ring-black/10"
          />
          <button 
            onClick={() => notify?.("API base updated")} 
            className="px-3 py-2 rounded-xl border bg-white hover:bg-slate-50"
          >
            Save
          </button>
        </div>

        {/* Auth section */}
        <div className="flex items-center gap-2">
          {auth?.user ? (
            <button 
              onClick={signOut} 
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-black text-white hover:opacity-90"
            >
              <LogOut className="h-4 w-4"/> Sign out
            </button>
          ) : (
            <span className="text-xs text-slate-500">Guest</span>
          )}
        </div>
      </div>

      {/* Nav tabs */}
      <nav className="max-w-6xl mx-auto px-2 pb-2 grid grid-cols-2 sm:flex gap-2">
        <TabBtn icon={<Search className="h-4 w-4"/>} active={tab==="browse"} onClick={() => setTab("browse")}>Browse</TabBtn>
        <TabBtn icon={<Plus className="h-4 w-4"/>} active={tab==="donate"} onClick={() => setTab("donate")}>Donate</TabBtn>
        <TabBtn icon={<Send className="h-4 w-4"/>} active={tab==="request"} onClick={() => setTab("request")}>Request</TabBtn>
        <TabBtn icon={<Layers className="h-4 w-4"/>} active={tab==="my"} onClick={() => setTab("my")}>My Items</TabBtn>
        <TabBtn icon={<UserPlus className="h-4 w-4"/>} active={tab==="auth"} onClick={() => setTab("auth")}>
          {auth?.user? "Profile" : "Login/Signup"}
        </TabBtn>
        <TabBtn icon={<Shield className="h-4 w-4"/>} active={tab==="admin"} onClick={() => setTab("admin")}>Admin</TabBtn>
      </nav>
    </header>
  );
}
