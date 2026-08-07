import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import auth from '../services/auth';
import { TRANSLATIONS } from '../utils/i18n';

function SidebarLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [diseaseMenuOpen, setDiseaseMenuOpen] = useState(
    location.pathname.includes('disease') || location.pathname.includes('treatment')
  );
  const [chatOpen, setChatOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [lang, setLang] = useState(localStorage.getItem('agroai_lang') || 'en');
  
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const changeLang = (l) => {
    setLang(l);
    localStorage.setItem('agroai_lang', l);
    setLangDropdownOpen(false);
    window.dispatchEvent(new Event('agroai_lang_changed'));
  };

  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! I am your AgroAI Assistant. How can I help with your crops or farm today?' }
  ]);
  const [inputMsg, setInputMsg] = useState('');

  const [userName, setUserName] = useState(
    localStorage.getItem('agroai_user_name') || 'Farmer'
  );
  const [cartCount, setCartCount] = useState(
    parseInt(localStorage.getItem('agroai_cart_count') || '0', 10)
  );

  useEffect(() => {
    const updateCount = () => {
      const storedCount = parseInt(localStorage.getItem('agroai_cart_count') || '0', 10);
      setCartCount(storedCount);
    };

    updateCount();
    window.addEventListener('agroai_cart_updated', updateCount);
    return () => window.removeEventListener('agroai_cart_updated', updateCount);
  }, [location.pathname]);

  useEffect(() => {
    const cachedName = localStorage.getItem('agroai_user_name');
    if (cachedName) setUserName(cachedName);

    auth.getProfile()
      .then((res) => {
        const userObj = res.data?.user;
        if (userObj) {
          const profileName = userObj.name || userObj.username || userObj.email?.split('@')[0] || 'Farmer';
          setUserName(profileName);
          localStorage.setItem('agroai_user_name', profileName);
        }
      })
      .catch(() => {});
  }, [location.pathname]);

  const avatarInitial = userName.charAt(0).toUpperCase() || 'F';

  const handleSendMessage = (e) => {
    e?.preventDefault();
    if (!inputMsg.trim()) return;

    const userText = inputMsg;
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setInputMsg('');

    setTimeout(() => {
      let botReply = 'I analyzed your request. AI recommendations show optimal nitrogen soil levels and steady crop growth.';
      if (userText.toLowerCase().includes('tomato')) {
        botReply = 'Tomato market price is currently ₹1,950/q (+8% rise). For early blight symptoms, apply copper fungicide spray.';
      } else if (userText.toLowerCase().includes('fertilizer') || userText.toLowerCase().includes('soil')) {
        botReply = 'Based on loamy soil analysis, recommended N-P-K ratio is 50:40:35 with Urea and DAP top-dressing.';
      }
      setMessages((prev) => [...prev, { sender: 'bot', text: botReply }]);
    }, 600);
  };

  const languagesList = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'te', name: 'తెలుగు (Telugu)', flag: '🇮🇳' },
    { code: 'hi', name: 'हिंदी (Hindi)', flag: '🇮🇳' },
    { code: 'kn', name: 'ಕನ್ನಡ (Kannada)', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ் (Tamil)', flag: '🇮🇳' }
  ];

  const mobileNavTabs = [
    {
      id: 'home',
      label: t.home,
      path: '/dashboard',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    {
      id: 'market',
      label: t.market,
      path: '/market-prices',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    },
    {
      id: 'ai',
      label: t.farmAi,
      path: '/ai-disease-detection',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    },
    {
      id: 'shop',
      label: t.shop,
      path: '/marketplace',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      id: 'more',
      label: t.more,
      path: '#more',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-[#05130d] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950 pb-16 md:pb-0">
      {/* TOPBAR */}
      <header className="sticky top-0 z-40 bg-[#05130d] border-b border-[#0e2e21] px-4 py-2.5 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          {/* Mobile Drawer Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-300 hover:text-emerald-400 p-1.5 rounded-lg hover:bg-[#0a2217]"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <Link to="/dashboard" className="flex items-center gap-2 font-black text-xl text-emerald-400 tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              🌱
            </span>
            <span>AgroAI</span>
          </Link>
        </div>

        {/* Topbar Right Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* MULTI-LANGUAGE SELECTOR PILL */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1.5 rounded-xl bg-[#0a2217] border border-[#123827] px-2.5 py-1.5 text-xs font-bold text-slate-200 hover:border-emerald-500/50 transition"
              title="Change Language"
            >
              <span>{languagesList.find(l => l.code === lang)?.flag}</span>
              <span className="uppercase text-[11px] font-extrabold text-emerald-400">{lang}</span>
              <svg className="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-[#0a2217] border border-[#123827] shadow-2xl p-2 z-50 animate-fadeInUp space-y-1">
                <div className="px-2 py-1 text-[10px] font-extrabold uppercase text-slate-400 border-b border-[#123827]">
                  Select Language / భాష
                </div>
                {languagesList.map((item) => (
                  <button
                    key={item.code}
                    onClick={() => changeLang(item.code)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-xl transition ${
                      lang === item.code ? 'bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30' : 'text-slate-200 hover:bg-[#123827]'
                    }`}
                  >
                    <span>{item.name}</span>
                    <span>{item.flag}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Cart Icon */}
          <button
            onClick={() => navigate('/marketplace')}
            className="relative p-2 rounded-lg text-slate-300 hover:text-emerald-400 hover:bg-[#0a2217] transition"
            title="Shopping Cart"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-slate-950">
              {cartCount}
            </span>
          </button>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative p-2 rounded-lg text-slate-300 hover:text-emerald-400 hover:bg-[#0a2217] transition"
              title="Notifications"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-slate-950">
                3
              </span>
            </button>

            {/* Notifications Dropdown */}
            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-[#0a2217] border border-[#123827] shadow-2xl p-4 z-50 animate-fadeInUp">
                <div className="flex items-center justify-between border-b border-[#123827] pb-2 mb-3">
                  <h4 className="font-bold text-sm text-emerald-400">Real-time Push Alerts</h4>
                  <span className="text-xs text-slate-400">3 new</span>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
                    <p className="font-semibold text-amber-300">⚠️ Heatwave Alert</p>
                    <p className="text-slate-300 text-[11px] mt-0.5">Temperatures &gt;42°C expected in AP &amp; Telangana. Irrigate early morning.</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                    <p className="font-semibold text-emerald-300">📈 Mandi Price Alert</p>
                    <p className="text-slate-300 text-[11px] mt-0.5">Tomato prices up +8% at Karnal &amp; Bowenpally Mandi (₹2,100/q).</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20">
                    <p className="font-semibold text-blue-300">🦠 Disease Scan Ready</p>
                    <p className="text-slate-300 text-[11px] mt-0.5">Early Blight diagnosis report generated with treatment advice.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Pill */}
          <div className="relative">
            <button
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="flex items-center gap-2 rounded-full bg-[#0a2217] border border-[#123827] pl-1 pr-3 py-1 text-xs font-semibold text-slate-200 hover:border-emerald-500/50 transition"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-slate-950 font-black text-xs uppercase">
                {avatarInitial}
              </div>
              <div className="text-left hidden sm:block">
                <div className="font-bold text-slate-100 leading-none">{userName}</div>
              </div>
              <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Profile Dropdown */}
            {userDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-[#0a2217] border border-[#123827] shadow-2xl p-2 z-50 animate-fadeInUp space-y-1">
                <button
                  onClick={() => {
                    setUserDropdownOpen(false);
                    navigate('/profile');
                  }}
                  className="w-full text-left px-3 py-2 text-xs rounded-xl text-slate-200 hover:bg-[#123827] hover:text-emerald-400 transition"
                >
                  👤 {t.profile}
                </button>
                <button
                  onClick={() => {
                    setUserDropdownOpen(false);
                    navigate('/admin');
                  }}
                  className="w-full text-left px-3 py-2 text-xs rounded-xl text-slate-200 hover:bg-[#123827] hover:text-emerald-400 transition"
                >
                  👨‍💼 Admin Panel
                </button>
                <button
                  onClick={() => {
                    setUserDropdownOpen(false);
                    navigate('/analytics');
                  }}
                  className="w-full text-left px-3 py-2 text-xs rounded-xl text-slate-200 hover:bg-[#123827] hover:text-emerald-400 transition"
                >
                  📊 {t.analytics}
                </button>
                <div className="my-1 border-t border-[#123827]" />
                <button
                  onClick={() => {
                    localStorage.removeItem('agroai_token');
                    navigate('/login');
                  }}
                  className="w-full text-left px-3 py-2 text-xs rounded-xl text-rose-400 hover:bg-rose-500/10 transition font-bold"
                >
                  🚪 Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* MAIN BODY: SIDEBAR + CONTENT */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* LEFT SIDEBAR (Desktop & Mobile Drawer) */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#071911] border-r border-[#0e2e21] flex flex-col justify-between transform transition-transform duration-300 md:static md:translate-x-0 ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
          }`}
        >
          <div className="p-4 space-y-6 overflow-y-auto">
            {/* Sidebar Branding Subheader */}
            <div className="px-2 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 text-lg">🌾</span>
                  <span className="font-extrabold text-slate-100 tracking-tight text-sm">AgroAI</span>
                </div>
                <div className="text-[10px] text-slate-400 font-medium tracking-wide mt-0.5 uppercase">
                  Smart Farm Platform
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="md:hidden text-slate-400 hover:text-white p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            {/* Navigation Section */}
            <nav className="space-y-1">
              {/* Dashboard */}
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                  location.pathname === '/dashboard'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold'
                    : 'text-slate-300 hover:bg-[#0a2217] hover:text-white'
                }`}
              >
                <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                {t.dashboard}
              </Link>

              {/* Smart Farming */}
              <Link
                to="/crop-recommendation"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                  location.pathname === '/crop-recommendation' || location.pathname === '/fertilizer-recommendation'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold'
                    : 'text-slate-300 hover:bg-[#0a2217] hover:text-white'
                }`}
              >
                <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                {t.smartFarming}
              </Link>

              {/* Collapsible DISEASE DETECTION */}
              <div>
                <button
                  onClick={() => setDiseaseMenuOpen(!diseaseMenuOpen)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition uppercase tracking-wider ${
                    location.pathname.includes('disease')
                      ? 'text-emerald-400'
                      : 'text-slate-300 hover:bg-[#0a2217]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L5.6 15.12a2 2 0 00-1.022.547l-1.3 1.3A2 2 0 003 18.384V19a2 2 0 002 2h14a2 2 0 002-2v-.616a2 2 0 00-.278-1.042l-1.3-1.3z" />
                    </svg>
                    {t.diseaseDetection}
                  </div>
                  <svg className={`w-3.5 h-3.5 transition-transform ${diseaseMenuOpen ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {diseaseMenuOpen && (
                  <div className="ml-4 pl-3 border-l border-[#123827] mt-1 space-y-1">
                    <Link
                      to="/ai-disease-detection?tab=upload"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block px-3 py-2 rounded-lg text-xs font-medium transition ${
                        location.search.includes('upload') || location.pathname === '/ai-disease-detection'
                          ? 'text-emerald-400 bg-emerald-500/10 font-bold'
                          : 'text-slate-300 hover:text-emerald-400 hover:bg-[#0a2217]'
                      }`}
                    >
                      {t.uploadLeaf}
                    </Link>
                    <Link
                      to="/ai-disease-detection?tab=history"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block px-3 py-2 rounded-lg text-xs font-medium transition ${
                        location.search.includes('history')
                          ? 'text-emerald-400 bg-emerald-500/10 font-bold'
                          : 'text-slate-300 hover:text-emerald-400 hover:bg-[#0a2217]'
                      }`}
                    >
                      Disease History
                    </Link>
                    <Link
                      to="/ai-disease-detection?tab=treatment"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block px-3 py-2 rounded-lg text-xs font-medium transition ${
                        location.search.includes('treatment')
                          ? 'text-emerald-400 bg-emerald-500/10 font-bold'
                          : 'text-slate-300 hover:text-emerald-400 hover:bg-[#0a2217]'
                      }`}
                    >
                      Treatment Library
                    </Link>
                  </div>
                )}
              </div>

              {/* Market Intelligence */}
              <Link
                to="/market-prices"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition ${
                  location.pathname === '/market-prices'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold'
                    : 'text-slate-300 hover:bg-[#0a2217] hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  {t.marketPrices}
                </div>
                <svg className="w-3.5 h-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </Link>

              {/* Marketplace */}
              <Link
                to="/marketplace"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                  location.pathname === '/marketplace'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold'
                    : 'text-slate-300 hover:bg-[#0a2217] hover:text-white'
                }`}
              >
                <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {t.marketplace}
              </Link>

              {/* Equipment Rental */}
              <Link
                to="/nearby-services"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition ${
                  location.pathname === '/nearby-services'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold'
                    : 'text-slate-300 hover:bg-[#0a2217] hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm">🚜</span>
                  {t.equipment}
                </div>
                <svg className="w-3.5 h-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </Link>

              {/* Government Schemes */}
              <Link
                to="/schemes"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                  location.pathname === '/schemes'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold'
                    : 'text-slate-300 hover:bg-[#0a2217] hover:text-white'
                }`}
              >
                <span className="text-sm">🏛️</span>
                {t.schemes}
              </Link>

              {/* Admin Panel */}
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                  location.pathname === '/admin'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold'
                    : 'text-slate-300 hover:bg-[#0a2217] hover:text-white'
                }`}
              >
                <span className="text-sm">👨‍💼</span>
                Admin Management
              </Link>

              {/* AI Assistant */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setChatOpen(true);
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-slate-300 hover:bg-[#0a2217] hover:text-emerald-400 transition"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm">🤖</span>
                  {t.aiAssistant}
                </div>
                <svg className="w-3.5 h-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Profit Optimizer */}
              <Link
                to="/analytics"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition ${
                  location.pathname === '/analytics'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold'
                    : 'text-slate-300 hover:bg-[#0a2217] hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  {t.analytics}
                </div>
                <svg className="w-3.5 h-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </Link>

              {/* My Profile */}
              <Link
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                  location.pathname === '/profile'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold'
                    : 'text-slate-300 hover:bg-[#0a2217] hover:text-white'
                }`}
              >
                <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {t.profile}
              </Link>
            </nav>
          </div>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-[#0e2e21] text-[10px] text-slate-500">
            <div className="font-bold text-slate-400">AgroAI v1.0</div>
            <div>Powered by AI &amp; ML</div>
          </div>
        </aside>

        {/* Mobile Drawer Overlay */}
        {mobileMenuOpen && (
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          />
        )}

        {/* MAIN VIEW CONTENT CONTAINER */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#05130d] text-slate-100">
          {children}
        </main>
      </div>

      {/* MOBILE BOTTOM NAVIGATION BAR matching screenshot */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#071911]/95 backdrop-blur-md border-t border-[#0e2e21] px-2 py-1.5 flex items-center justify-around">
        {mobileNavTabs.map((tab) => {
          const isActive = tab.path !== '#more' && (location.pathname === tab.path || (tab.id === 'ai' && location.pathname.includes('disease')));

          return (
            <button
              key={tab.id}
              onClick={() => {
                if (tab.id === 'more') {
                  setMobileMenuOpen(!mobileMenuOpen);
                } else {
                  setMobileMenuOpen(false);
                  navigate(tab.path);
                }
              }}
              className="flex flex-col items-center justify-center py-1 px-3 rounded-xl transition relative group"
            >
              {isActive && (
                <span className="absolute -top-1.5 h-1 w-7 rounded-full bg-emerald-400 shadow-glow" />
              )}
              <div className={`transition ${isActive ? 'text-emerald-400 scale-110' : 'text-slate-400 hover:text-slate-200'}`}>
                {tab.icon}
              </div>
              <span className={`text-[10px] font-bold mt-0.5 transition ${isActive ? 'text-emerald-400' : 'text-slate-400'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* FLOATING AI CHATBOT WIDGET BUTTON */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-20 md:bottom-6 right-5 z-50 h-13 w-13 md:h-14 md:w-14 rounded-full bg-emerald-500 text-slate-950 shadow-2xl flex items-center justify-center hover:bg-emerald-400 hover:scale-105 transition duration-200 border-2 border-emerald-300"
        title="Open AI Assistant"
      >
        <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>

      {/* CHAT MODAL / SIDE PANEL */}
      {chatOpen && (
        <div className="fixed bottom-36 md:bottom-24 right-5 z-50 w-96 max-w-[calc(100vw-2.5rem)] rounded-3xl bg-[#0a2217] border border-[#123827] shadow-2xl overflow-hidden flex flex-col h-[460px] animate-fadeInUp">
          {/* Chat Header */}
          <div className="bg-[#071911] px-4 py-3 border-b border-[#123827] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs">
                🤖
              </span>
              <div>
                <h4 className="font-bold text-sm text-slate-100">AgroAI Smart Assistant</h4>
                <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" /> Online &amp; Ready
                </p>
              </div>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-[#123827]"
            >
              ✕
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 space-y-3 overflow-y-auto text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs ${
                    m.sender === 'user'
                      ? 'bg-emerald-500 text-slate-950 font-semibold rounded-br-none'
                      : 'bg-[#071911] text-slate-200 border border-[#123827] rounded-bl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Suggestions */}
          <div className="px-3 py-1.5 bg-[#071911]/50 border-t border-[#123827] flex gap-1.5 overflow-x-auto text-[11px]">
            <button
              onClick={() => setInputMsg('What is tomato price trend?')}
              className="px-2.5 py-1 rounded-full bg-[#123827] text-emerald-300 whitespace-nowrap hover:bg-emerald-500/20"
            >
              📈 Tomato prices
            </button>
            <button
              onClick={() => setInputMsg('How to treat early blight?')}
              className="px-2.5 py-1 rounded-full bg-[#123827] text-emerald-300 whitespace-nowrap hover:bg-emerald-500/20"
            >
              🌿 Early blight
            </button>
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSendMessage} className="p-3 bg-[#071911] border-t border-[#123827] flex gap-2">
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder="Ask AgroAI anything..."
              className="flex-1 rounded-xl bg-[#05130d] border border-[#123827] px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              className="rounded-xl bg-emerald-500 px-3 py-2 text-slate-950 font-bold hover:bg-emerald-400 transition text-xs"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default SidebarLayout;
