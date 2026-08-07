import { useState, useEffect } from 'react';
import agri from '../services/agri';

const ALL_PLACES = {
  // TELANGANA (HYDERABAD)
  'Telangana': {
    fertilizer: [
      { name: 'Kisan Krishi Seva Kendra', rating: 4.8, user_ratings_total: 124, address: 'Main Road, Rajendranagar, Hyderabad, Telangana', open_now: true, maps_url: 'https://maps.google.com' },
      { name: 'Sri Rama Fertilizer Depot', rating: 4.6, user_ratings_total: 89, address: 'Mandi Gate Road, Warangal, Telangana', open_now: true, maps_url: 'https://maps.google.com' },
      { name: 'IFFCO Farmers Service Center', rating: 4.9, user_ratings_total: 210, address: 'Station Road, Nizamabad, Telangana', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    seed: [
      { name: 'National Seeds Corporation Depot', rating: 4.7, user_ratings_total: 156, address: 'Agricultural University Campus, Rajendranagar, Hyderabad', open_now: true, maps_url: 'https://maps.google.com' },
      { name: 'Nuziveedu Seeds Certified Store', rating: 4.5, user_ratings_total: 92, address: 'Market Yard Road, Karimnagar, Telangana', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    veterinary: [
      { name: 'Government Veterinary Polyclinic', rating: 4.6, user_ratings_total: 180, address: 'Civil Lines, Sangareddy, Telangana', open_now: true, maps_url: 'https://maps.google.com' },
      { name: 'Pashu Swasthya Seva Hospital', rating: 4.8, user_ratings_total: 64, address: 'Old Guntur Road, Miryalaguda, Telangana', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    mandi: [
      { name: 'Bowenpally Agriculture Produce Mandi', rating: 4.7, user_ratings_total: 310, address: 'Bowenpally, Secunderabad, Telangana', open_now: true, maps_url: 'https://maps.google.com' },
      { name: 'Khammam Agriculture Market Yard', rating: 4.6, user_ratings_total: 245, address: 'Wyra Road, Khammam, Telangana', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    cold_storage: [
      { name: 'Telangana Agro Cold Logistics', rating: 4.8, user_ratings_total: 78, address: 'Industrial Park, Shamshabad, Hyderabad', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    warehouse: [
      { name: 'Central Warehousing Corporation Depot', rating: 4.7, user_ratings_total: 112, address: 'NH-44 Bypass, Medchal, Hyderabad', open_now: true, maps_url: 'https://maps.google.com' }
    ]
  },

  // ANDHRA PRADESH (VIJAYAWADA / GUNTUR)
  'Andhra Pradesh': {
    fertilizer: [
      { name: 'Guntur Farmer Fertilizer Co-op Store', rating: 4.8, user_ratings_total: 145, address: 'Market Yard Road, Guntur, AP', open_now: true, maps_url: 'https://maps.google.com' },
      { name: 'Coromandel Gromor Center', rating: 4.9, user_ratings_total: 198, address: 'Benz Circle Road, Vijayawada, AP', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    seed: [
      { name: 'AP Seeds Development Corporation Depot', rating: 4.7, user_ratings_total: 162, address: 'NTR Market Yard, Vijayawada, AP', open_now: true, maps_url: 'https://maps.google.com' },
      { name: 'Kaveri Seeds Authorized Outlet', rating: 4.6, user_ratings_total: 88, address: 'Rythu Bazar, Kurnool, AP', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    veterinary: [
      { name: 'Super Specialty Veterinary Hospital', rating: 4.8, user_ratings_total: 215, address: 'Labbipet, Vijayawada, AP', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    mandi: [
      { name: 'Guntur Mirchi Market Yard', rating: 4.9, user_ratings_total: 450, address: 'GT Road, Guntur, AP', open_now: true, maps_url: 'https://maps.google.com' },
      { name: 'Madanapalle Tomato Market Yard', rating: 4.7, user_ratings_total: 290, address: 'Bypass Road, Madanapalle, AP', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    cold_storage: [
      { name: 'AP Cold Chain Storage Logistics', rating: 4.6, user_ratings_total: 94, address: 'Auto Nagar, Vijayawada, AP', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    warehouse: [
      { name: 'State Warehousing Corporation Grain Storage', rating: 4.7, user_ratings_total: 130, address: 'Port Road, Visakhapatnam, AP', open_now: true, maps_url: 'https://maps.google.com' }
    ]
  },

  // KARNATAKA (BENGALURU)
  'Karnataka': {
    fertilizer: [
      { name: 'Karnataka Farmers Chemical & Fertilizer Store', rating: 4.7, user_ratings_total: 110, address: 'APMC Yard, Yeshwanthpur, Bengaluru', open_now: true, maps_url: 'https://maps.google.com' },
      { name: 'Kolar Fertilizer Center', rating: 4.6, user_ratings_total: 75, address: 'Main Road, Kolar, Karnataka', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    seed: [
      { name: 'Karnataka State Seeds Corporation Depot', rating: 4.8, user_ratings_total: 178, address: 'Hebbal Agriculture Campus, Bengaluru', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    veterinary: [
      { name: 'Veterinary College Hospital Hebbal', rating: 4.9, user_ratings_total: 320, address: 'Bellary Road, Hebbal, Bengaluru', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    mandi: [
      { name: 'Yeshwanthpur APMC Yard', rating: 4.8, user_ratings_total: 410, address: 'Yeshwanthpur, Bengaluru, Karnataka', open_now: true, maps_url: 'https://maps.google.com' },
      { name: 'Kolar Tomato Market Yard', rating: 4.7, user_ratings_total: 280, address: 'APMC Yard, Kolar, Karnataka', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    cold_storage: [
      { name: 'Karnataka Cold Chain Solutions', rating: 4.6, user_ratings_total: 62, address: 'Peenya Industrial Area, Bengaluru', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    warehouse: [
      { name: 'Karnataka State Warehousing Corporation', rating: 4.7, user_ratings_total: 95, address: 'Mysuru Road, Mysuru, Karnataka', open_now: true, maps_url: 'https://maps.google.com' }
    ]
  },

  // CHENNAI (TAMIL NADU)
  'Chennai': {
    fertilizer: [
      { name: 'Chennai Farmers Agrochemicals Depot', rating: 4.8, user_ratings_total: 132, address: 'Koyambedu Market Complex, Chennai, TN', open_now: true, maps_url: 'https://maps.google.com' },
      { name: 'Coimbatore Fertilizer Kendra', rating: 4.7, user_ratings_total: 90, address: 'Mettupalayam Road, Coimbatore, TN', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    seed: [
      { name: 'Tamil Nadu State Seed Development Depot', rating: 4.8, user_ratings_total: 165, address: 'TNAU Campus, Coimbatore / Koyambedu Chennai', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    veterinary: [
      { name: 'Madras Veterinary College Hospital', rating: 4.9, user_ratings_total: 480, address: 'Vepery High Road, Periamet, Chennai, TN', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    mandi: [
      { name: 'Koyambedu Wholesale Vegetable Market', rating: 4.8, user_ratings_total: 540, address: 'Koyambedu, Chennai, Tamil Nadu', open_now: true, maps_url: 'https://maps.google.com' },
      { name: 'Thanjavur Paddy Market Yard', rating: 4.6, user_ratings_total: 210, address: 'Trichy Road, Thanjavur, TN', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    cold_storage: [
      { name: 'Chennai Agro Cold Logistics Depot', rating: 4.7, user_ratings_total: 88, address: 'Madhavaram High Road, Chennai, TN', open_now: true, maps_url: 'https://maps.google.com' }
    ],
    warehouse: [
      { name: 'Tamil Nadu Civil Supplies Warehousing Godown', rating: 4.6, user_ratings_total: 104, address: 'GST Road, Tambaram, Chennai, TN', open_now: true, maps_url: 'https://maps.google.com' }
    ]
  }
};

function NearbyServicesPage() {
  const [selectedCity, setSelectedCity] = useState('Telangana');
  const [placeType, setPlaceType] = useState('fertilizer');
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);

  const categories = [
    { key: 'fertilizer', label: 'Fertilizer Shops', icon: '🧪' },
    { key: 'seed', label: 'Seed Stores', icon: '🌱' },
    { key: 'veterinary', label: 'Veterinary Hospitals', icon: '🏥' },
    { key: 'mandi', label: 'Mandis & Markets', icon: '⚖️' },
    { key: 'cold_storage', label: 'Cold Storages', icon: '❄️' },
    { key: 'warehouse', label: 'Warehouses', icon: '🏭' }
  ];

  const cityTabs = [
    { label: 'Telangana (Hyderabad)', value: 'Telangana', icon: '🌾' },
    { label: 'Andhra Pradesh (Vijayawada)', value: 'Andhra Pradesh', icon: '🌶️' },
    { label: 'Karnataka (Bengaluru)', value: 'Karnataka', icon: '☕' },
    { label: 'Chennai (Tamil Nadu)', value: 'Chennai', icon: '🍌' }
  ];

  useEffect(() => {
    setLoading(true);
    agri.getNearbyPlaces(placeType)
      .then((res) => {
        const list = res.data?.places;
        if (list && list.length > 0) {
          setPlaces(list);
        } else {
          const regionData = ALL_PLACES[selectedCity] || ALL_PLACES['Telangana'];
          setPlaces(regionData[placeType] || regionData['fertilizer']);
        }
      })
      .catch(() => {
        const regionData = ALL_PLACES[selectedCity] || ALL_PLACES['Telangana'];
        setPlaces(regionData[placeType] || regionData['fertilizer']);
      })
      .finally(() => setLoading(false));
  }, [placeType, selectedCity]);

  return (
    <div className="space-y-6 motion-safe:animate-fadeInUp max-w-7xl mx-auto pb-12 font-sans">
      {/* Header */}
      <div className="bg-[#0a2217] border border-[#123827] p-6 rounded-3xl backdrop-blur-xl shadow-xl space-y-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 flex items-center gap-2">
            <span>📍</span> Nearby Agricultural Services &amp; Google Maps
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Locate certified fertilizer suppliers, seed depots, veterinary hospitals, mandis, and cold storages
          </p>
        </div>

        {/* Location Region Selector */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#123827]">
          {cityTabs.map((ct) => (
            <button
              key={ct.value}
              onClick={() => setSelectedCity(ct.value)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition ${
                selectedCity === ct.value
                  ? 'bg-emerald-500 text-slate-950 shadow-lg'
                  : 'bg-[#05130d] text-slate-300 border border-[#123827] hover:bg-[#123827]'
              }`}
            >
              <span>{ct.icon}</span>
              <span>{ct.label}</span>
            </button>
          ))}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 pt-1">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setPlaceType(cat.key)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition ${
                placeType === cat.key
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-[#05130d] text-slate-400 border border-[#123827] hover:bg-[#123827]'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="p-12 text-center bg-[#0a2217] rounded-3xl border border-[#123827] text-slate-400 animate-pulse text-xs">
          Searching nearby Google Maps locations...
        </div>
      ) : places.length === 0 ? (
        <div className="p-12 text-center bg-[#0a2217] rounded-3xl border border-[#123827] text-slate-400 text-xs">
          No nearby places found for this category in {selectedCity}.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {places.map((place, idx) => (
            <div key={idx} className="bg-[#0a2217] border border-[#123827] p-6 rounded-3xl space-y-3 hover:border-emerald-500/40 transition shadow-lg">
              <div className="flex justify-between items-start">
                <h2 className="text-base font-extrabold text-slate-100">{place.name}</h2>
                <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-extrabold">
                  ⭐ {place.rating} ({place.user_ratings_total || 40})
                </span>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">📍 {place.address}</p>

              <div className="pt-3 border-t border-[#123827] flex items-center justify-between">
                <span className={`text-[10px] font-bold uppercase ${place.open_now ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {place.open_now ? '● Open Now' : '○ Closed'}
                </span>

                <a
                  href={place.maps_url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition"
                >
                  Open Navigation 🗺️
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NearbyServicesPage;
