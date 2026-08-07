import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import dashboardApi from '../services/dashboard';
import auth from '../services/auth';

function Dashboard() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState(
    localStorage.getItem('agroai_user_name') || 'Farmer'
  );

  const [weather, setWeather] = useState({
    temp: '38°C',
    humidity: '49%',
    wind: '12km/h'
  });

  const [mandiPrices, setMandiPrices] = useState([
    { crop: 'Tomato', market: 'Karnal Mandi', state: 'Haryana', price: '1,950', forecast: 'Bullish', trend: '+8%' },
    { crop: 'Wheat', market: 'Khanna Mandi', state: 'Punjab', price: '2,275', forecast: 'Stable', trend: '+2%' },
    { crop: 'Rice (Basmati)', market: 'Nizamabad', state: 'Telangana', price: '4,100', forecast: 'Bullish', trend: '+5%' },
    { crop: 'Potato', market: 'Agra Mandi', state: 'Uttar Pradesh', price: '1,200', forecast: 'Bearish', trend: '-3%' },
    { crop: 'Cotton', market: 'Rajkot', state: 'Gujarat', price: '6,850', forecast: 'Bullish', trend: '+4%' }
  ]);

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

    dashboardApi.overview()
      .then((res) => {
        if (res.data?.cards) {
          const wCard = res.data.cards.find(c => c.title?.toLowerCase().includes('weather'));
          if (wCard && wCard.value) {
            setWeather(prev => ({ ...prev, temp: wCard.value }));
          }
        }
      })
      .catch((err) => console.warn('Dashboard fetch notice:', err));
  }, []);


  const quickTools = [
    { title: 'Crop Recommendation', desc: 'Get AI crop advice', icon: '🌱', path: '/crop-recommendation' },
    { title: 'Disease Detection', desc: 'Upload leaf photo', icon: '🦠', path: '/ai-disease-detection' },
    { title: 'Market Prices', desc: 'Live Mandi rates', icon: '📈', path: '/market-prices' },
    { title: 'Marketplace', desc: 'Buy seeds & supplies', icon: '🛒', path: '/marketplace' },
    { title: 'Rent Equipment', desc: 'Tractors & harvesters', icon: '🚜', path: '/nearby-services' },
    { title: 'Profit Optimizer', desc: 'Calculate ROI', icon: '📊', path: '/analytics' }
  ];

  return (
    <div className="space-y-6 pb-12 max-w-7xl mx-auto">
      {/* 1. GREEN HERO BANNER */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-600 p-6 text-white shadow-xl flex items-center justify-between">
        <div className="space-y-2 z-10">
          <div className="inline-block rounded-md bg-emerald-900/40 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-emerald-200 border border-emerald-400/30">
            PREMIUM FARM PORTAL
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2">
            Good Evening, {userName} <span className="text-2xl">👋</span>
          </h1>
          <p className="text-xs sm:text-sm font-medium text-emerald-100 flex items-center gap-1.5">
            <span>🌱</span> AI recommends prepping your fields for sowing. Live mandi trends show a bullish rise.
          </p>
        </div>
        <div className="hidden md:flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-2xl shadow-inner">
          🌱
        </div>
      </div>

      {/* 2. TOP 4 METRIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: LIVE WEATHER */}
        <div className="rounded-2xl bg-[#0a2217] border border-[#123827] p-4 flex justify-between items-start hover:border-emerald-500/40 transition shadow-lg">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">LIVE WEATHER</div>
            <div className="text-2xl font-black text-slate-100 mt-1">{weather.temp}</div>
            <div className="text-xs text-slate-400 mt-0.5">
              Hum: {weather.humidity} • Wind: {weather.wind}
            </div>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#071911] text-amber-400 border border-[#123827]">
            ☁️
          </div>
        </div>

        {/* Card 2: AI RECOMMENDATION */}
        <div className="rounded-2xl bg-[#0a2217] border border-[#123827] p-4 flex justify-between items-start hover:border-emerald-500/40 transition shadow-lg">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">AI RECOMMENDATION</div>
            <div className="text-2xl font-black text-slate-100 mt-1">Wheat</div>
            <div className="text-xs text-emerald-400 font-semibold mt-0.5">
              82% Match • Rabi Season
            </div>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#071911] text-emerald-400 border border-[#123827]">
            🌱
          </div>
        </div>

        {/* Card 3: MARKET PRICE ALERT */}
        <div className="rounded-2xl bg-[#0a2217] border border-[#123827] p-4 flex justify-between items-start hover:border-emerald-500/40 transition shadow-lg">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">MARKET PRICE ALERT</div>
            <div className="text-2xl font-black text-emerald-400 mt-1">+8% Rise</div>
            <div className="text-xs text-slate-400 mt-0.5">
              Tomato rates: ₹1,950/q
            </div>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#071911] text-blue-400 border border-[#123827]">
            📈
          </div>
        </div>

        {/* Card 4: PROFIT OPTIMIZER */}
        <div className="rounded-2xl bg-[#0a2217] border border-[#123827] p-4 flex justify-between items-start hover:border-emerald-500/40 transition shadow-lg">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">PROFIT OPTIMIZER</div>
            <div className="text-2xl font-black text-slate-100 mt-1">₹45.2K</div>
            <div className="text-xs text-emerald-400 font-semibold mt-0.5">
              ROI: +12% this month
            </div>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#071911] text-purple-400 border border-[#123827]">
            🧮
          </div>
        </div>
      </div>

      {/* 3. MIDDLE SECTION: TOMATO PRICE CHART + RECENT ADVISORIES */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tomato Price Trend Line Chart (2 Cols) */}
        <div className="lg:col-span-2 rounded-2xl bg-[#0a2217] border border-[#123827] p-5 shadow-lg flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-slate-100 tracking-tight">
              Tomato Price Trend (₹/quintal)
            </h3>
            <button
              onClick={() => navigate('/market-prices')}
              className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 transition"
            >
              Live Mandi
            </button>
          </div>

          {/* SVG Smooth Price Line Graph */}
          <div className="w-full h-48 relative pt-4">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 500 150">
              {/* Horizontal Gridlines */}
              <line x1="40" y1="20" x2="490" y2="20" stroke="#123827" strokeDasharray="3 3" />
              <line x1="40" y1="55" x2="490" y2="55" stroke="#123827" strokeDasharray="3 3" />
              <line x1="40" y1="90" x2="490" y2="90" stroke="#123827" strokeDasharray="3 3" />
              <line x1="40" y1="125" x2="490" y2="125" stroke="#123827" strokeDasharray="3 3" />

              {/* Y-Axis Labels */}
              <text x="5" y="24" fill="#8ba898" fontSize="10">2000</text>
              <text x="5" y="59" fill="#8ba898" fontSize="10">1500</text>
              <text x="5" y="94" fill="#8ba898" fontSize="10">1000</text>
              <text x="25" y="129" fill="#8ba898" fontSize="10">0</text>

              {/* Glowing Line */}
              <path
                d="M 50,60 Q 120,50 190,65 T 330,45 T 480,52"
                fill="none"
                stroke="#10b981"
                strokeWidth="3"
              />
              {/* Gradient Area below line */}
              <path
                d="M 50,60 Q 120,50 190,65 T 330,45 T 480,52 L 480,125 L 50,125 Z"
                fill="url(#emerald-gradient)"
                opacity="0.15"
              />

              <defs>
                <linearGradient id="emerald-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Data Points */}
              <circle cx="50" cy="60" r="4" fill="#10b981" stroke="#05130d" strokeWidth="2" />
              <circle cx="140" cy="53" r="4" fill="#10b981" stroke="#05130d" strokeWidth="2" />
              <circle cx="230" cy="68" r="4" fill="#10b981" stroke="#05130d" strokeWidth="2" />
              <circle cx="320" cy="46" r="4" fill="#10b981" stroke="#05130d" strokeWidth="2" />
              <circle cx="410" cy="48" r="4" fill="#10b981" stroke="#05130d" strokeWidth="2" />
              <circle cx="480" cy="52" r="4" fill="#10b981" stroke="#05130d" strokeWidth="2" />
            </svg>

            {/* X-Axis Labels */}
            <div className="flex justify-between pl-10 pr-2 pt-2 text-[10px] text-slate-400 font-medium">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
            </div>
          </div>
        </div>

        {/* Recent Advisories (1 Col) */}
        <div className="rounded-2xl bg-[#0a2217] border border-[#123827] p-5 shadow-lg flex flex-col justify-between space-y-4">
          <h3 className="font-extrabold text-sm text-slate-100 flex items-center gap-2 tracking-tight">
            <span>⚠️</span> Recent Advisories
          </h3>

          <div className="space-y-3 flex-1">
            <div className="p-3 rounded-xl bg-[#071911] border border-amber-500/20 text-xs">
              <div className="font-bold text-amber-300 flex items-center gap-1.5">
                <span>⚠️</span> Heatwave Alert
              </div>
              <div className="text-[11px] text-slate-300 mt-1">
                Temperatures &gt;42°C expected. Irrigate early morning.
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#071911] border border-emerald-500/20 text-xs">
              <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                <span>⚡</span> Aphid Advisory
              </div>
              <div className="text-[11px] text-slate-300 mt-1">
                Aphid activity increasing in potato regions. Apply neem oil.
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#071911] border border-blue-500/20 text-xs">
              <div className="font-bold text-blue-300 flex items-center gap-1.5">
                <span>ℹ️</span> Rice Price Spike
              </div>
              <div className="text-[11px] text-slate-300 mt-1">
                Basmati rates up 8% at Karnal Mandi. Good time to sell.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. QUICK TOOLS GRID */}
      <div className="space-y-3">
        <h3 className="font-extrabold text-sm text-slate-100 flex items-center gap-2">
          <span>⚡</span> Quick Tools
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickTools.map((tool, idx) => (
            <div
              key={idx}
              onClick={() => navigate(tool.path)}
              className="group rounded-2xl bg-[#0a2217] border border-[#123827] p-4 flex items-center justify-between cursor-pointer hover:border-emerald-500/60 hover:bg-[#071911] transition shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#071911] border border-[#123827] text-xl group-hover:scale-110 transition duration-200">
                  {tool.icon}
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-100 group-hover:text-emerald-400 transition">
                    {tool.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{tool.desc}</p>
                </div>
              </div>
              <span className="text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition text-sm">
                →
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 5. LIVE MANDI PRICES TABLE */}
      <div className="rounded-2xl bg-[#0a2217] border border-[#123827] p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-sm text-slate-100 flex items-center gap-2">
            <span>📊</span> Live Mandi Prices
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#123827] text-[10px] uppercase font-extrabold text-slate-400">
                <th className="pb-3">CROP</th>
                <th className="pb-3">MARKET</th>
                <th className="pb-3">STATE</th>
                <th className="pb-3">PRICE (₹/Q)</th>
                <th className="pb-3">FORECAST</th>
                <th className="pb-3">TREND</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#123827] text-slate-200">
              {mandiPrices.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#071911]/60 transition">
                  <td className="py-3 font-bold text-slate-100">{row.crop}</td>
                  <td className="py-3 text-slate-300">{row.market}</td>
                  <td className="py-3 text-slate-400">{row.state}</td>
                  <td className="py-3 font-extrabold text-emerald-400">₹{row.price}</td>
                  <td className="py-3 font-semibold text-slate-300">{row.forecast}</td>
                  <td className="py-3">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      row.trend.startsWith('+') ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                    }`}>
                      {row.trend}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-[11px] text-slate-500 text-center pt-2">
          Start the backend server to load live market data.
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
