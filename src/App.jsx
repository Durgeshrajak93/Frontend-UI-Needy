import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useStickyState } from "./utils/useStickyState";
import { DEFAULT_API_BASE } from "./utils/route"
import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";

// Pages
import Browse from "./components/Pages/Browse";
import Donate from "./components/Pages/Donate";
import Request from "./components/Pages/Request";
import MyItems from "./components/Pages/MyItems";
import Auth from "./components/Pages/Auth";
import Admin from "./components/Pages/Admin";

export default function App() {
  const [apiBase, setApiBase] = useStickyState(DEFAULT_API_BASE, "apiBase");
  const [auth, setAuth] = useStickyState(null, "auth");

  function notify(msg, type = "info") {
    alert(`${type.toUpperCase()}: ${msg}`);
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header apiBase={apiBase} setApiBase={setApiBase} auth={auth} />
        
        <main className="flex-1 p-4">
          <Routes>
            <Route path="/" element={<Browse apiBase={apiBase} auth={auth} notify={notify} />} />
            <Route path="/donate" element={<Donate apiBase={apiBase} auth={auth} notify={notify} />} />
            <Route path="/request" element={<Request apiBase={apiBase} auth={auth} notify={notify} />} />
            <Route path="/my-items" element={<MyItems apiBase={apiBase} auth={auth} notify={notify} />} />
            <Route path="/auth" element={<Auth apiBase={apiBase} auth={auth} setAuth={setAuth} notify={notify} />} />
            <Route path="/admin" element={<Admin apiBase={apiBase} auth={auth} notify={notify} />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
