import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import auth from '../services/auth';
import agri from '../services/agri';

function Navbar() {
  const [token, setToken] = useState(localStorage.getItem('agroai_token'));
  const [open, setOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const currentToken = localStorage.getItem('agroai_token');
    setToken(currentToken);

    if (currentToken) {
      agri.getNotifications()
        .then((res) => setUnreadCount(res.data?.unread_count || 0))
        .catch(() => {});
    }
  }, [location]);

  const isPublicPage = ['/', '/login', '/register', '/forgot-password'].includes(location.pathname);
  const showAuthLinks = token && !isPublicPage;

  const handleLogout = () => {
    auth.logout().catch(() => {});
    localStorage.removeItem('agroai_token');
    setToken(null);
    navigate('/login');
  };

  return (
    <header className="bg-slate-900/90 backdrop-blur-md text-slate-100 shadow-xl border-b border-slate-800 sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="text-xl font-black tracking-tight text-emerald-400 flex items-center gap-2">
          <span>🌾</span> AgroAI
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-lg bg-slate-800 p-2 text-white"
            onClick={() => setOpen(!open)}
          >
            {open ? '✕' : '☰'}
          </button>

          <nav className={`w-full items-center text-xs font-extrabold md:flex md:w-auto md:gap-3 ${open ? 'block' : 'hidden'}`}>
            <div className="flex flex-col gap-1 md:flex-row md:items-center">
              <Link to="/" className="rounded-lg px-3 py-2 text-slate-300 hover:text-emerald-400 transition">
                Home
              </Link>
              {token ? (
                <>
                  <Link to="/dashboard" className="rounded-lg px-3 py-2 text-slate-300 hover:text-emerald-400 transition">
                    Dashboard
                  </Link>
                  <Link to="/weather" className="rounded-lg px-3 py-2 text-slate-300 hover:text-emerald-400 transition">
                    Weather ☀️
                  </Link>
                  <Link to="/market-prices" className="rounded-lg px-3 py-2 text-slate-300 hover:text-emerald-400 transition">
                    Prices 📈
                  </Link>
                  <Link to="/schemes" className="rounded-lg px-3 py-2 text-slate-300 hover:text-emerald-400 transition">
                    Schemes 🏛️
                  </Link>
                  <Link to="/nearby-services" className="rounded-lg px-3 py-2 text-slate-300 hover:text-emerald-400 transition">
                    Nearby 📍
                  </Link>
                  <Link to="/ai-disease-detection" className="rounded-lg px-3 py-2 text-slate-300 hover:text-emerald-400 transition">
                    Disease AI 🦠
                  </Link>
                  <Link to="/crop-recommendation" className="rounded-lg px-3 py-2 text-slate-300 hover:text-emerald-400 transition">
                    Crop AI 🌾
                  </Link>
                  <Link to="/marketplace" className="rounded-lg px-3 py-2 text-slate-300 hover:text-emerald-400 transition">
                    Marketplace 🛒
                  </Link>
                  <Link to="/news" className="rounded-lg px-3 py-2 text-slate-300 hover:text-emerald-400 transition">
                    News 📰
                  </Link>
                  <Link to="/analytics" className="rounded-lg px-3 py-2 text-slate-300 hover:text-emerald-400 transition">
                    Analytics 📊
                  </Link>
                  <Link to="/profile" className="rounded-lg px-3 py-2 text-slate-300 hover:text-emerald-400 transition">
                    Profile 👤
                  </Link>
                  <Link to="/admin" className="rounded-lg px-3 py-2 text-slate-300 hover:text-emerald-400 transition">
                    Admin ⚙️
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="rounded-lg px-3 py-2 text-left text-rose-400 hover:text-rose-300 transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="rounded-lg px-3 py-2 text-slate-300 hover:text-white transition">
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="rounded-lg bg-emerald-500 px-3 py-2 font-black text-slate-950 hover:bg-emerald-400 transition"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
