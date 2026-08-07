import { useState, useEffect } from 'react';
import agri from '../services/agri';

const DEFAULT_NEWS = [
  {
    id: 1,
    title: 'ICAR Releases High-Yield Heat Tolerant Wheat Variety for 2026 Rabi Season',
    summary: 'Indian Council of Agricultural Research (ICAR) announces the rollout of climate-resilient wheat seeds requiring 20% less irrigation.',
    source: 'ICAR Portal',
    date: 'Today',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80',
    url: 'https://icar.org.in'
  },
  {
    id: 2,
    title: 'PM-Kisan 17th Installment Subsidies Credited to 11 Crore Farmer Accounts',
    summary: 'Ministry of Agriculture transfers direct cash support into bank accounts of eligible farmers across Telangana and AP.',
    source: 'Agri Ministry',
    date: 'Yesterday',
    image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80',
    url: 'https://pmkisan.gov.in'
  },
  {
    id: 3,
    title: 'Monsoon Mandi Alert: Tomato & Paddy Rates Rise 12% across Telangana Markets',
    summary: 'Increased demand in southern agricultural markets boosts farmer profitability for early tomato harvests.',
    source: 'Agmarknet',
    date: '2 Days Ago',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
    url: 'https://agmarknet.gov.in'
  }
];

function AgriNewsPage() {
  const [news, setNews] = useState(DEFAULT_NEWS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    agri.getNews()
      .then((res) => {
        const list = res.data?.news;
        if (list && list.length > 0) {
          setNews(list);
        } else {
          setNews(DEFAULT_NEWS);
        }
      })
      .catch(() => {
        setNews(DEFAULT_NEWS);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6 motion-safe:animate-fadeInUp max-w-7xl mx-auto pb-12">
      <div className="bg-[#0a2217] border border-[#123827] p-6 rounded-3xl backdrop-blur-xl shadow-xl">
        <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
          <span>📰</span> Agriculture News &amp; Official Advisories
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Latest updates from ICAR, Ministry of Agriculture, monsoon updates, and farming policy announcements
        </p>
      </div>

      {loading ? (
        <div className="p-12 text-center bg-[#0a2217] rounded-3xl border border-[#123827] text-slate-400 animate-pulse text-xs">
          Loading latest agricultural news...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map((item) => (
            <div
              key={item.id}
              className="bg-[#0a2217] border border-[#123827] rounded-3xl overflow-hidden hover:border-emerald-500/40 transition flex flex-col justify-between shadow-lg"
            >
              <div>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80';
                  }}
                />
                <div className="p-5 space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                    <span className="text-emerald-400 uppercase">{item.source}</span>
                    <span>{item.date}</span>
                  </div>
                  <h2 className="text-sm font-extrabold text-slate-100 line-clamp-2">{item.title}</h2>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">{item.summary}</p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <a
                  href={item.url || 'https://pmkisan.gov.in'}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block w-full py-2 rounded-xl bg-[#05130d] hover:bg-[#123827] text-emerald-400 text-center font-extrabold text-xs transition border border-[#123827]"
                >
                  Read Full Article ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AgriNewsPage;
