import { useState, useEffect } from 'react';
import agri from '../services/agri';

const ALL_SCHEMES = [
  // CENTRAL SCHEMES
  {
    title: 'PM-KISAN Samman Nidhi',
    state: 'Central Govt',
    category: 'Financial Subsidies',
    description: 'Direct income support of ₹6,000 per year to all landholding farmer families across the country in 3 equal installments.',
    eligibility: 'All small & marginal landholding farmer families possessing cultivable land across India.',
    benefits: '₹6,000 / year direct bank transfer',
    documents_required: 'Aadhaar Card, Land Revenue Record (Pahani/Khasra), Bank Account details.',
    application_link: 'https://pmkisan.gov.in'
  },
  {
    title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    state: 'Central Govt',
    category: 'Crop Insurance',
    description: 'Comprehensive crop risk coverage from pre-sowing to post-harvest losses due to natural calamities, pests & diseases.',
    eligibility: 'Farmers growing notified crops in notified areas including sharecroppers.',
    benefits: 'Full crop financial compensation with low premium (1.5% - 2%)',
    documents_required: 'Land possession certificate, Aadhaar card, Bank passbook, Crop Sowing certificate.',
    application_link: 'https://pmfby.gov.in'
  },

  // TELANGANA
  {
    title: 'Rythu Bandhu Scheme (Telangana)',
    state: 'Telangana',
    category: 'State Agriculture Grant',
    description: 'Investment support scheme for agriculture & horticulture crops by providing ₹10,000 per acre per year for two seasons.',
    eligibility: 'Pattadar farmers owning agricultural land in Telangana.',
    benefits: '₹5,000 per acre per crop season (₹10,000/year)',
    documents_required: 'Pattadar Passbook, Aadhaar card, IFSC linked Bank account.',
    application_link: 'https://rythubandhu.telangana.gov.in'
  },
  {
    title: 'Rythu Bima Group Life Insurance (Telangana)',
    state: 'Telangana',
    category: 'Farmer Life Insurance',
    description: 'Financial security and social protection to farmer families in the event of natural or accidental demise.',
    eligibility: 'All enrolled farmers aged 18 to 59 years holding land in Telangana.',
    benefits: '₹5,000,000 (₹5 Lakhs) direct settlement to nominee within 10 days',
    documents_required: 'Aadhaar card, Pattadar passbook, Nominee ID & Bank details.',
    application_link: 'https://rythubima.telangana.gov.in'
  },

  // ANDHRA PRADESH
  {
    title: 'YSR Rythu Bharosa - PM KISAN (Andhra Pradesh)',
    state: 'Andhra Pradesh',
    category: 'Financial Subsidies',
    description: 'Financial assistance scheme of ₹13,500 per year provided to farmer families including tenant farmers in AP.',
    eligibility: 'Cultivator families owning land in AP & landless SC/ST/BC/Minority tenant farmers.',
    benefits: '₹13,500 / year financial aid delivered in 3 installments',
    documents_required: 'Aadhaar Card, Webland Pahani, CCRC Tenant Certificate, Bank Account.',
    application_link: 'https://ysrrythubharosa.ap.gov.in'
  },
  {
    title: 'YSR Free Crop Insurance Scheme (Andhra Pradesh)',
    state: 'Andhra Pradesh',
    category: 'Crop Insurance',
    description: 'State government pays the entire crop insurance premium on behalf of farmers for notified crops.',
    eligibility: 'All farmers who e-crop register their land in Andhra Pradesh.',
    benefits: '100% free insurance premium coverage with prompt claim settlement',
    documents_required: 'e-Crop enrollment receipt, Aadhaar card, Bank passbook.',
    application_link: 'https://karshak.ap.gov.in'
  },

  // KARNATAKA
  {
    title: 'Raitha Vidya Nidhi Scheme (Karnataka)',
    state: 'Karnataka',
    category: 'Education Scholarship',
    description: 'Scholarship program for children of farmers pursuing higher education from Class 10 to post-graduation.',
    eligibility: 'Students whose parents are registered farmers in Karnataka (FID registered).',
    benefits: '₹2,500 to ₹11,000 per year direct student scholarship',
    documents_required: 'Farmer ID (FID), Student Aadhaar Card, College Admission receipt.',
    application_link: 'https://raitamitra.karnataka.gov.in'
  },
  {
    title: 'Krishi Bhagya Scheme (Karnataka)',
    state: 'Karnataka',
    category: 'Water Conservation Subsidy',
    description: 'Financial subsidy for constructing farm ponds (Krishi Honda), polythene lining, diesel pumps, and micro-irrigation.',
    eligibility: 'Rainfed farmers in dry zone districts of Karnataka.',
    benefits: '50% to 80% subsidy for farm ponds and drip sprinkler units',
    documents_required: 'RTC land record, Aadhaar card, Bank passbook, Soil test report.',
    application_link: 'https://krishibhagya.karnataka.gov.in'
  },

  // TAMIL NADU / CHENNAI
  {
    title: 'Kalaignarin All Village Agriculture Development (Tamil Nadu)',
    state: 'Tamil Nadu',
    category: 'Rural Agri Infrastructure',
    description: 'Integrated village agricultural development scheme for soil health, borewells, free saplings, and drip setups.',
    eligibility: 'Farmers in selected village panchayats across Tamil Nadu.',
    benefits: 'Free fruit saplings, soil testing kit, 100% drip subsidy for small farmers',
    documents_required: 'Chitta/Adangal land document, Aadhaar card, Community certificate.',
    application_link: 'https://tnagrisnet.tn.gov.in'
  },
  {
    title: 'Chief Minister Solar Powered Pump Sets Scheme (Tamil Nadu)',
    state: 'Tamil Nadu',
    category: 'Solar Energy Subsidy',
    description: 'Provision of off-grid solar powered water pumping systems for agricultural irrigation in non-electrified farms.',
    eligibility: 'Individual farmers with land ownership and ground water clearance in TN.',
    benefits: '70% capital subsidy on 5 HP to 10 HP solar pumpsets',
    documents_required: 'Land Chitta document, Aadhaar card, Water availability certificate.',
    application_link: 'https://teda.in'
  }
];

function GovernmentSchemesPage() {
  const [schemes, setSchemes] = useState(ALL_SCHEMES);
  const [search, setSearch] = useState('');
  const [selectedState, setSelectedState] = useState('All');
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [loading, setLoading] = useState(false);

  const filterSchemes = (list, query, st) => {
    let result = [...list];

    if (st && st !== 'All') {
      result = result.filter(s =>
        s.state.toLowerCase().includes(st.toLowerCase()) ||
        s.state === 'Central Govt' ||
        (st === 'Chennai' && s.state === 'Tamil Nadu')
      );
    }

    if (query?.trim()) {
      const q = query.toLowerCase();
      result = result.filter(s =>
        s.title.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.state.toLowerCase().includes(q)
      );
    }

    return result;
  };

  useEffect(() => {
    setLoading(true);
    agri.getSchemes({ search })
      .then((res) => {
        const list = res.data?.schemes;
        if (list && list.length > 0) {
          setSchemes(filterSchemes(list, search, selectedState));
        } else {
          setSchemes(filterSchemes(ALL_SCHEMES, search, selectedState));
        }
      })
      .catch(() => {
        setSchemes(filterSchemes(ALL_SCHEMES, search, selectedState));
      })
      .finally(() => setLoading(false));
  }, [search, selectedState]);

  const stateTabs = [
    { label: 'All Regions', value: 'All', icon: '🇮🇳' },
    { label: 'Telangana', value: 'Telangana', icon: '🌾' },
    { label: 'Andhra Pradesh', value: 'Andhra Pradesh', icon: '🌶️' },
    { label: 'Karnataka', value: 'Karnataka', icon: '☕' },
    { label: 'Tamil Nadu / Chennai', value: 'Tamil Nadu', icon: '🍌' }
  ];

  return (
    <div className="space-y-6 motion-safe:animate-fadeInUp max-w-7xl mx-auto pb-12 font-sans">
      {/* Header */}
      <div className="bg-[#0a2217] border border-[#123827] p-6 rounded-3xl backdrop-blur-xl shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
              <span>🏛️</span> Government Agriculture Schemes &amp; Subsidies
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Central &amp; State welfare subsidies across Telangana, Andhra Pradesh, Karnataka, and Tamil Nadu
            </p>
          </div>

          <input
            type="text"
            placeholder="Search schemes by name or state..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-[#05130d] border border-[#123827] text-xs text-slate-100 placeholder-slate-500 w-full md:w-72 focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* State Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#123827]">
          {stateTabs.map((st) => (
            <button
              key={st.value}
              onClick={() => setSelectedState(st.value)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition ${
                selectedState === st.value
                  ? 'bg-emerald-500 text-slate-950 shadow-lg'
                  : 'bg-[#05130d] text-slate-300 border border-[#123827] hover:bg-[#123827]'
              }`}
            >
              <span>{st.icon}</span>
              <span>{st.label}</span>
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="p-12 text-center bg-[#0a2217] rounded-3xl border border-[#123827] text-slate-400 animate-pulse text-xs">
          Loading government schemes...
        </div>
      ) : schemes.length === 0 ? (
        <div className="p-12 text-center bg-[#0a2217] rounded-3xl border border-[#123827] text-slate-400 text-xs">
          No government schemes found matching &quot;{search}&quot;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {schemes.map((scheme, idx) => (
            <div
              key={idx}
              className="bg-[#0a2217] border border-[#123827] p-6 rounded-3xl space-y-4 hover:border-emerald-500/40 transition flex flex-col justify-between shadow-lg"
            >
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-extrabold uppercase tracking-wider">
                    {scheme.category || 'General Agriculture'}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-[#05130d] text-slate-400 border border-[#123827] text-[10px] font-bold">
                    📍 {scheme.state}
                  </span>
                </div>
                <h2 className="text-lg font-extrabold text-slate-100">{scheme.title}</h2>
                <p className="text-xs text-slate-300 leading-relaxed">{scheme.description}</p>
              </div>

              <div className="pt-4 border-t border-[#123827] space-y-3">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400">Eligibility:</span>
                  <p className="text-xs text-slate-300 font-medium mt-0.5">{scheme.eligibility}</p>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400">Key Benefits:</span>
                  <p className="text-xs text-emerald-400 font-bold mt-0.5">{scheme.benefits}</p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => setSelectedScheme(scheme)}
                    className="text-xs font-extrabold text-slate-300 hover:text-white underline"
                  >
                    View Required Documents
                  </button>

                  <a
                    href={scheme.application_link || 'https://pmkisan.gov.in'}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition"
                  >
                    Apply Now ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL FOR REQUIRED DOCUMENTS */}
      {selectedScheme && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl bg-[#0a2217] border border-[#123827] p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-extrabold text-slate-100">{selectedScheme.title}</h3>
            <div className="space-y-3 text-xs">
              <div>
                <span className="font-bold text-slate-400 uppercase">Required Documents:</span>
                <p className="text-slate-200 mt-1 bg-[#05130d] p-3 rounded-xl border border-[#123827] leading-relaxed">
                  {selectedScheme.documents_required}
                </p>
              </div>
              <div>
                <span className="font-bold text-slate-400 uppercase">Official Portal:</span>
                <a
                  href={selectedScheme.application_link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 font-bold block mt-1 underline truncate"
                >
                  {selectedScheme.application_link}
                </a>
              </div>
            </div>

            <button
              onClick={() => setSelectedScheme(null)}
              className="w-full py-2.5 rounded-xl bg-[#123827] text-slate-100 font-extrabold border border-emerald-500/30 hover:bg-emerald-500/20 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default GovernmentSchemesPage;
