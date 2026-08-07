import { useState } from 'react';
import agri from '../services/agri';

function FertilizerRecommendPage() {
  const [form, setForm] = useState({
    crop: 'Tomato',
    soil_type: 'Red Clay Loam',
    n: 35,
    p: 25,
    k: 30,
    ph: 6.5
  });

  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await agri.getFertilizerRecommendation(form);
      setRecommendation(res.data?.recommendation || null);
    } catch (err) {
      console.error('Fertilizer prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 motion-safe:animate-fadeInUp">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl backdrop-blur-xl">
        <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
          <span>🧪</span> AI Fertilizer Recommendation Engine
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Get precise fertilizer dosage, application timing, and organic alternatives tailored for your crop
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* INPUT FORM */}
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4">
          <h2 className="text-base font-extrabold text-slate-100">Crop & Soil Parameters</h2>

          <div>
            <label className="text-slate-400 font-bold uppercase text-xs">Target Crop</label>
            <input
              type="text"
              value={form.crop}
              onChange={(e) => setForm({ ...form, crop: e.target.value })}
              className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-xs text-slate-100"
              required
            />
          </div>

          <div>
            <label className="text-slate-400 font-bold uppercase text-xs">Soil Type</label>
            <select
              value={form.soil_type}
              onChange={(e) => setForm({ ...form, soil_type: e.target.value })}
              className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-xs text-slate-100"
            >
              <option value="Red Clay Loam">Red Clay Loam</option>
              <option value="Black Cotton Soil">Black Cotton Soil</option>
              <option value="Alluvial Soil">Alluvial Soil</option>
              <option value="Sandy Loam">Sandy Loam</option>
            </select>
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            <div>
              <label className="text-slate-400 font-bold uppercase">Nitrogen (N)</label>
              <input
                type="number"
                value={form.n}
                onChange={(e) => setForm({ ...form, n: e.target.value })}
                className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
                required
              />
            </div>
            <div>
              <label className="text-slate-400 font-bold uppercase">Phosphorus (P)</label>
              <input
                type="number"
                value={form.p}
                onChange={(e) => setForm({ ...form, p: e.target.value })}
                className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
                required
              />
            </div>
            <div>
              <label className="text-slate-400 font-bold uppercase">Potassium (K)</label>
              <input
                type="number"
                value={form.k}
                onChange={(e) => setForm({ ...form, k: e.target.value })}
                className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-slate-400 font-bold uppercase text-xs">Soil pH</label>
            <input
              type="number"
              step="0.1"
              value={form.ph}
              onChange={(e) => setForm({ ...form, ph: e.target.value })}
              className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-xs text-slate-100"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition"
          >
            {loading ? 'Calculating Dosage...' : 'Calculate Fertilizer Dosage'}
          </button>
        </form>

        {/* OUTPUT DISPLAY */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950/60 border border-teal-500/20 p-6 rounded-3xl space-y-4 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-teal-400 uppercase tracking-widest block">Fertilizer Prescription</span>
            <h2 className="text-xl font-black text-slate-100 mt-1">Recommended Fertilizer</h2>
          </div>

          {recommendation ? (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-teal-950/80 border border-teal-700 text-center space-y-1">
                <span className="text-xl font-black text-teal-300 block">{recommendation.recommended_fertilizer}</span>
                <span className="text-xs text-teal-200 font-extrabold block">Required Quantity: {recommendation.quantity}</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-2 text-xs">
                <span className="text-slate-400 font-bold uppercase block">Usage Instructions:</span>
                <p className="text-slate-200 leading-relaxed">{recommendation.usage_instructions}</p>

                <span className="text-emerald-400 font-bold uppercase block pt-2">Organic Alternative:</span>
                <p className="text-emerald-300 leading-relaxed">{recommendation.organic_alternative}</p>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-500 text-xs">
              Enter crop and soil details to view fertilizer dosage and application guidelines.
            </div>
          )}

          <div className="text-[10px] text-slate-500 text-center">
            * Calibrated for ICAR soil nutrient standards
          </div>
        </div>
      </div>
    </div>
  );
}

export default FertilizerRecommendPage;
