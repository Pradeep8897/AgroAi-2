import { useState, useEffect } from 'react';
import dashboardService from '../services/dashboard';

const DEFAULT_CHARTS = {
  income_analytics: [
    { date: 'Jul 25', income: 320000, expense: 80000 },
    { date: 'Jul 27', income: 340000, expense: 82000 },
    { date: 'Jul 29', income: 310000, expense: 78000 },
    { date: 'Jul 31', income: 350000, expense: 85000 },
    { date: 'Aug 02', income: 380000, expense: 90000 },
    { date: 'Aug 04', income: 360000, expense: 88000 },
    { date: 'Aug 06', income: 390000, expense: 92000 }
  ]
};

function FarmerAnalyticsPage() {
  const [charts, setCharts] = useState(DEFAULT_CHARTS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dashboardService.getCharts()
      .then((res) => {
        if (res.data?.income_analytics) {
          setCharts(res.data);
        } else {
          setCharts(DEFAULT_CHARTS);
        }
      })
      .catch(() => {
        setCharts(DEFAULT_CHARTS);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6 motion-safe:animate-fadeInUp max-w-7xl mx-auto pb-12">
      <div className="bg-[#0a2217] border border-[#123827] p-6 rounded-3xl backdrop-blur-xl shadow-xl">
        <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
          <span>📊</span> Farmer Analytics &amp; Financial Reports
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Track harvest income, farm operational expenses, crop yields, weather history, and disease scan reports
        </p>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-[#0a2217] border border-[#123827] text-center shadow-lg">
          <span className="text-xs font-bold text-slate-400 uppercase">Season Income</span>
          <span className="text-2xl font-black text-emerald-400 mt-1 block">₹3,28,400</span>
          <span className="text-[10px] text-emerald-400 font-bold mt-1 block">+12% vs last season</span>
        </div>

        <div className="p-5 rounded-3xl bg-[#0a2217] border border-[#123827] text-center shadow-lg">
          <span className="text-xs font-bold text-slate-400 uppercase">Season Expenses</span>
          <span className="text-2xl font-black text-rose-400 mt-1 block">₹82,400</span>
          <span className="text-[10px] text-slate-400 font-bold mt-1 block">Seeds, fertilizers, labor</span>
        </div>

        <div className="p-5 rounded-3xl bg-[#0a2217] border border-[#123827] text-center shadow-lg">
          <span className="text-xs font-bold text-slate-400 uppercase">Net Farm Profit</span>
          <span className="text-2xl font-black text-sky-400 mt-1 block">₹2,46,000</span>
          <span className="text-[10px] text-sky-400 font-bold mt-1 block">75% profit margin</span>
        </div>

        <div className="p-5 rounded-3xl bg-[#0a2217] border border-[#123827] text-center shadow-lg">
          <span className="text-xs font-bold text-slate-400 uppercase">Total Crop Yield</span>
          <span className="text-2xl font-black text-amber-400 mt-1 block">18.4 Tons</span>
          <span className="text-[10px] text-amber-400 font-bold mt-1 block">Across 2.5 Acres</span>
        </div>
      </div>

      {loading ? (
        <div className="p-12 text-center bg-[#0a2217] rounded-3xl border border-[#123827] text-slate-400 animate-pulse text-xs">
          Generating analytical charts...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Income vs Expense Chart Simulation */}
          <div className="bg-[#0a2217] border border-[#123827] p-6 rounded-3xl space-y-4 shadow-lg">
            <h2 className="text-base font-extrabold text-slate-100">💰 Financial Trend (15 Days)</h2>
            <div className="space-y-3">
              {charts?.income_analytics?.slice(0, 7).map((item, idx) => (
                <div key={idx} className="space-y-1 text-xs">
                  <div className="flex justify-between text-slate-300 font-bold">
                    <span>{item.date}</span>
                    <span className="text-emerald-400">₹{item.income.toLocaleString()}</span>
                  </div>
                  <div className="h-2 w-full bg-[#05130d] rounded-full overflow-hidden border border-[#123827]">
                    <div
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${Math.min(100, (item.income / 400000) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Crop Growth & Disease Analytics */}
          <div className="bg-[#0a2217] border border-[#123827] p-6 rounded-3xl space-y-4 shadow-lg">
            <h2 className="text-base font-extrabold text-slate-100">🌾 Crop Production Analytics</h2>
            <div className="space-y-3">
              {[
                { crop: 'Tomato (Rabi)', yield: '8.2 Tons', health: '96% Healthy', status: 'Optimal' },
                { crop: 'Rice / Paddy (Kharif)', yield: '6.4 Tons', health: '94% Healthy', status: 'Optimal' },
                { crop: 'Chili (Rabi)', yield: '3.8 Tons', health: '89% Healthy', status: 'Monitored' }
              ].map((c, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-[#071911] border border-[#123827] flex justify-between items-center text-xs">
                  <div>
                    <span className="font-extrabold text-slate-100 block">{c.crop}</span>
                    <span className="text-slate-400 font-medium mt-0.5 block">Est. Yield: {c.yield}</span>
                  </div>
                  <div className="text-right">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold block text-[10px]">
                      {c.health}
                    </span>
                    <span className="text-[10px] text-slate-400 mt-1 block">{c.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FarmerAnalyticsPage;
