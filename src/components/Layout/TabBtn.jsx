export default function TabBtn({ icon, children, active, onClick }) {
  return (
    <button 
      onClick={onClick} 
      className={`px-3 py-2 rounded-xl text-sm inline-flex items-center gap-2 border ${
        active? "bg-black text-white border-black" : "bg-white hover:bg-slate-50"
      }`}
    >
      {icon}{children}
    </button>
  );
}
