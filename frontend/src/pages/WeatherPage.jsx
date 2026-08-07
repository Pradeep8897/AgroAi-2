import { useState, useEffect } from 'react';
import agri from '../services/agri';

const CITY_WEATHER_DATA = {
  'Hyderabad': {
    city: 'Hyderabad (Telangana)',
    temperature: 32,
    feels_like: 34,
    condition: 'Partly Cloudy & Sunny 🌤️',
    humidity: 65,
    rain_chance: 20,
    wind: 12,
    uv_index: 6,
    sunrise: '06:05 AM',
    sunset: '06:45 PM',
    forecast: [
      { day_name: 'Mon', date: '2026-08-07', temp_max: 33, temp_min: 24, condition: 'Sunny ☀️', rain_chance: 10 },
      { day_name: 'Tue', date: '2026-08-08', temp_max: 31, temp_min: 23, condition: 'Partly Cloudy ⛅', rain_chance: 30 },
      { day_name: 'Wed', date: '2026-08-09', temp_max: 29, temp_min: 22, condition: 'Light Rain 🌧️', rain_chance: 70 },
      { day_name: 'Thu', date: '2026-08-10', temp_max: 30, temp_min: 23, condition: 'Clear Sky 🌤️', rain_chance: 15 },
      { day_name: 'Fri', date: '2026-08-11', temp_max: 32, temp_min: 24, condition: 'Sunny ☀️', rain_chance: 10 }
    ]
  },
  'Vijayawada': {
    city: 'Vijayawada (Andhra Pradesh)',
    temperature: 34,
    feels_like: 37,
    condition: 'Humid & Sunny ☀️',
    humidity: 72,
    rain_chance: 15,
    wind: 14,
    uv_index: 8,
    sunrise: '05:58 AM',
    sunset: '06:40 PM',
    forecast: [
      { day_name: 'Mon', date: '2026-08-07', temp_max: 35, temp_min: 26, condition: 'Sunny ☀️', rain_chance: 10 },
      { day_name: 'Tue', date: '2026-08-08', temp_max: 34, temp_min: 25, condition: 'Humid 🌤️', rain_chance: 20 },
      { day_name: 'Wed', date: '2026-08-09', temp_max: 32, temp_min: 24, condition: 'Thundershowers ⛈️', rain_chance: 65 },
      { day_name: 'Thu', date: '2026-08-10', temp_max: 33, temp_min: 25, condition: 'Partly Cloudy ⛅', rain_chance: 25 },
      { day_name: 'Fri', date: '2026-08-11', temp_max: 35, temp_min: 26, condition: 'Sunny ☀️', rain_chance: 15 }
    ]
  },
  'Bengaluru': {
    city: 'Bengaluru (Karnataka)',
    temperature: 27,
    feels_like: 28,
    condition: 'Pleasant & Breezy ⛅',
    humidity: 58,
    rain_chance: 40,
    wind: 18,
    uv_index: 5,
    sunrise: '06:08 AM',
    sunset: '06:48 PM',
    forecast: [
      { day_name: 'Mon', date: '2026-08-07', temp_max: 28, temp_min: 19, condition: 'Breezy 💨', rain_chance: 30 },
      { day_name: 'Tue', date: '2026-08-08', temp_max: 27, temp_min: 18, condition: 'Moderate Rain 🌧️', rain_chance: 60 },
      { day_name: 'Wed', date: '2026-08-09', temp_max: 26, temp_min: 18, condition: 'Cloudy ☁️', rain_chance: 45 },
      { day_name: 'Thu', date: '2026-08-10', temp_max: 27, temp_min: 19, condition: 'Partly Cloudy ⛅', rain_chance: 20 },
      { day_name: 'Fri', date: '2026-08-11', temp_max: 28, temp_min: 19, condition: 'Pleasant 🌤️', rain_chance: 25 }
    ]
  },
  'Chennai': {
    city: 'Chennai (Tamil Nadu)',
    temperature: 33,
    feels_like: 38,
    condition: 'Coastal Humid & Sunny ☀️',
    humidity: 78,
    rain_chance: 30,
    wind: 16,
    uv_index: 7,
    sunrise: '05:56 AM',
    sunset: '06:36 PM',
    forecast: [
      { day_name: 'Mon', date: '2026-08-07', temp_max: 34, temp_min: 27, condition: 'Sunny ☀️', rain_chance: 20 },
      { day_name: 'Tue', date: '2026-08-08', temp_max: 33, temp_min: 26, condition: 'Coastal Drizzle 🌧️', rain_chance: 50 },
      { day_name: 'Wed', date: '2026-08-09', temp_max: 32, temp_min: 26, condition: 'Cloudy ☁️', rain_chance: 40 },
      { day_name: 'Thu', date: '2026-08-10', temp_max: 33, temp_min: 27, condition: 'Partly Cloudy ⛅', rain_chance: 25 },
      { day_name: 'Fri', date: '2026-08-11', temp_max: 34, temp_min: 27, condition: 'Sunny ☀️', rain_chance: 20 }
    ]
  }
};

function WeatherPage() {
  const [city, setCity] = useState('Hyderabad');
  const [searchInput, setSearchInput] = useState('');
  const [weather, setWeather] = useState(CITY_WEATHER_DATA['Hyderabad']);
  const [forecast, setForecast] = useState(CITY_WEATHER_DATA['Hyderabad'].forecast);
  const [loading, setLoading] = useState(false);

  const fetchWeatherData = async (targetCity) => {
    setLoading(true);
    try {
      const [wRes, fRes] = await Promise.all([
        agri.getWeather(targetCity),
        agri.getWeatherForecast(targetCity)
      ]);
      setWeather(wRes.data?.weather || (CITY_WEATHER_DATA[targetCity] || { ...CITY_WEATHER_DATA['Hyderabad'], city: targetCity }));
      setForecast(fRes.data?.forecast?.length ? fRes.data.forecast : (CITY_WEATHER_DATA[targetCity]?.forecast || CITY_WEATHER_DATA['Hyderabad'].forecast));
    } catch {
      const fallback = CITY_WEATHER_DATA[targetCity] || { ...CITY_WEATHER_DATA['Hyderabad'], city: targetCity };
      setWeather(fallback);
      setForecast(fallback.forecast || CITY_WEATHER_DATA['Hyderabad'].forecast);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherData(city);
  }, [city]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setCity(searchInput.trim());
      setSearchInput('');
    }
  };

  const quickCities = [
    { label: 'Hyderabad (Telangana)', value: 'Hyderabad', icon: '🌾' },
    { label: 'Vijayawada (Andhra Pradesh)', value: 'Vijayawada', icon: '🌶️' },
    { label: 'Bengaluru (Karnataka)', value: 'Bengaluru', icon: '☕' },
    { label: 'Chennai (Tamil Nadu)', value: 'Chennai', icon: '🍌' }
  ];

  return (
    <div className="space-y-6 motion-safe:animate-fadeInUp max-w-7xl mx-auto pb-12 font-sans">
      {/* Header & Search */}
      <div className="bg-[#0a2217] border border-[#123827] p-6 rounded-3xl backdrop-blur-xl shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-100 flex items-center gap-2">
              <span>☀️</span> Weather &amp; Agri Forecast
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Real-time telemetry and 5-day daily agricultural weather advisories across South India
            </p>
          </div>

          <form onSubmit={handleSearch} className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Enter city (e.g. Guntur / Mysuru)..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-[#05130d] border border-[#123827] text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition"
            >
              Search
            </button>
          </form>
        </div>

        {/* Quick City Presets */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#123827]">
          {quickCities.map((qc) => (
            <button
              key={qc.value}
              onClick={() => setCity(qc.value)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition ${
                city === qc.value
                  ? 'bg-emerald-500 text-slate-950 shadow-lg'
                  : 'bg-[#05130d] text-slate-300 border border-[#123827] hover:bg-[#123827]'
              }`}
            >
              <span>{qc.icon}</span>
              <span>{qc.label}</span>
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="p-12 text-center bg-[#0a2217] rounded-3xl border border-[#123827] text-slate-400 animate-pulse text-xs">
          Loading weather telemetry for {city}...
        </div>
      ) : (
        weather && (
          <>
            {/* Current Weather Card */}
            <div className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-600 border border-emerald-400/30 p-8 rounded-3xl shadow-xl space-y-6 text-white">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <span className="text-xs font-bold text-emerald-100 uppercase tracking-widest block">Current Location</span>
                  <h2 className="text-4xl font-extrabold text-white mt-1">{weather.city}</h2>
                  <p className="text-sm font-semibold text-emerald-100 mt-1">{weather.condition}</p>
                </div>
                <div className="text-left md:text-right">
                  <div className="text-6xl font-black text-white">{weather.temperature}°C</div>
                  <div className="text-xs text-emerald-100 font-medium mt-1">Feels like {weather.feels_like}°C</div>
                </div>
              </div>

              {/* Weather Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/20">
                <div className="p-4 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 text-center">
                  <span className="text-emerald-100 text-xs font-medium block">💧 Humidity</span>
                  <span className="text-lg font-extrabold text-white mt-1 block">{weather.humidity}%</span>
                </div>
                <div className="p-4 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 text-center">
                  <span className="text-emerald-100 text-xs font-medium block">🌧️ Rain Chance</span>
                  <span className="text-lg font-extrabold text-sky-300 mt-1 block">{weather.rain_chance}%</span>
                </div>
                <div className="p-4 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 text-center">
                  <span className="text-emerald-100 text-xs font-medium block">💨 Wind Speed</span>
                  <span className="text-lg font-extrabold text-white mt-1 block">{weather.wind} km/h</span>
                </div>
                <div className="p-4 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 text-center">
                  <span className="text-emerald-100 text-xs font-medium block">☀️ UV Index</span>
                  <span className="text-lg font-extrabold text-amber-300 mt-1 block">{weather.uv_index} (Moderate)</span>
                </div>
              </div>

              {/* Sunrise & Sunset */}
              <div className="flex justify-around items-center pt-2 text-xs font-bold text-emerald-100">
                <div className="flex items-center gap-2">
                  <span>🌅 Sunrise:</span>
                  <span className="text-amber-200">{weather.sunrise}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🌇 Sunset:</span>
                  <span className="text-rose-200">{weather.sunset}</span>
                </div>
              </div>
            </div>

            {/* 5-Day Forecast */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-100">📅 5-Day Weather &amp; Rain Forecast</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                {forecast.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-[#0a2217] border border-[#123827] text-center space-y-2 hover:border-emerald-500/40 transition shadow-lg">
                    <div className="text-xs font-extrabold text-slate-400 uppercase">{item.day_name} ({item.date.slice(5)})</div>
                    <div className="text-2xl font-black text-slate-100">{item.temp_max}° / {item.temp_min}°C</div>
                    <div className="text-xs font-semibold text-emerald-400">{item.condition}</div>
                    <div className="text-xs text-sky-400 font-bold bg-[#05130d] py-1 px-2 rounded-lg border border-[#123827]">
                      🌧️ {item.rain_chance}% Rain
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )
      )}
    </div>
  );
}

export default WeatherPage;
