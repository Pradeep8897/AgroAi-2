import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function AIDiseaseDetection() {
  const location = useLocation();
  const navigate = useNavigate();

  // Tab switching state: 'upload', 'history', 'treatment'
  const [activeTab, setActiveTab] = useState('upload');

  // Sync tab with URL search parameter
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tabParam = params.get('tab');
    if (tabParam && ['upload', 'history', 'treatment'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [location.search]);

  const switchTab = (tab) => {
    setActiveTab(tab);
    navigate(`/ai-disease-detection?tab=${tab}`);
  };

  // Upload Leaf State
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [report, setReport] = useState(null);

  // History State
  const [selectedDisease, setSelectedDisease] = useState('Early Blight (Tomato)');
  const [confidenceInput, setConfidenceInput] = useState('85');
  const [historyScans, setHistoryScans] = useState([
    { id: 1, disease: 'Early Blight', crop: 'Tomato', severity: 'Medium', confidence: '85%', date: 'Today, 2:30 PM' }
  ]);

  // Treatment Library State
  const [appliedActions, setAppliedActions] = useState([]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setReport(null);
    }
  };

  const handleDetect = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setReport({
        disease: 'Early Blight (Phytophthora infestans)',
        crop: 'Tomato',
        confidence: '94%',
        severity: 'Medium',
        description: 'Concentric dark rings identified on lower older leaves indicating early blight infection.',
        fungicide: 'Copper Fungicide spray or Mancozeb 75% WP.',
        organic: 'Apply Neem Oil (5ml/L) and remove lower infected leaves.'
      });
      setIsAnalyzing(false);
    }, 800);
  };

  const handleSaveScan = (e) => {
    e.preventDefault();
    const newScan = {
      id: Date.now(),
      disease: selectedDisease.split(' (')[0],
      crop: selectedDisease.includes('Tomato') ? 'Tomato' : 'Wheat',
      severity: 'Medium',
      confidence: `${confidenceInput}%`,
      date: 'Just now'
    };
    setHistoryScans((prev) => [newScan, ...prev]);
  };

  const handleApplyAction = (actionTitle, actionDesc) => {
    const newAction = {
      id: Date.now(),
      title: actionTitle,
      desc: actionDesc,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setAppliedActions((prev) => [newAction, ...prev]);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-100 tracking-tight flex items-center gap-2">
          {activeTab === 'upload' && '🌿 AI Disease Detection'}
          {activeTab === 'history' && '🦠 Disease Diagnosis History'}
          {activeTab === 'treatment' && '💊 Disease Treatment Library'}
        </h1>
        <p className="text-xs text-slate-400 font-medium mt-1">
          {activeTab === 'upload' && 'Upload a clear photo of an infected plant leaf to get instant disease diagnosis and treatment advice.'}
          {activeTab === 'history' && 'Simulate or save a disease detection result. Saved scans appear in history and can be used to open treatment suggestions.'}
          {activeTab === 'treatment' && 'Suggested treatments based on last disease scan. You can mark actions as applied to keep a log.'}
        </p>
      </div>

      {/* Sub-Navigation Tabs matching left sidebar subnav */}
      <div className="flex gap-2 border-b border-[#123827] pb-3">
        <button
          onClick={() => switchTab('upload')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'upload'
              ? 'bg-emerald-500 text-slate-950 shadow-md'
              : 'bg-[#0a2217] text-slate-300 hover:bg-[#123827]'
          }`}
        >
          📷 Upload Leaf Image
        </button>
        <button
          onClick={() => switchTab('history')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'history'
              ? 'bg-emerald-500 text-slate-950 shadow-md'
              : 'bg-[#0a2217] text-slate-300 hover:bg-[#123827]'
          }`}
        >
          📜 Disease History
        </button>
        <button
          onClick={() => switchTab('treatment')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'treatment'
              ? 'bg-emerald-500 text-slate-950 shadow-md'
              : 'bg-[#0a2217] text-slate-300 hover:bg-[#123827]'
          }`}
        >
          💊 Treatment Library
        </button>
      </div>

      {/* TAB 1: UPLOAD LEAF IMAGE (Image 3) */}
      {activeTab === 'upload' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Card: Upload Leaf Image */}
          <div className="rounded-2xl bg-[#0a2217] border border-[#123827] p-6 shadow-xl space-y-5">
            <div className="flex items-center gap-2 border-b border-[#123827] pb-3">
              <span>📷</span>
              <h2 className="font-extrabold text-sm text-slate-100">Upload Leaf Image</h2>
            </div>

            {/* Drag & Drop Box */}
            <label className="block border-2 border-dashed border-emerald-500/40 rounded-2xl p-8 text-center cursor-pointer hover:border-emerald-400 bg-[#071911]/50 transition">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
              {previewUrl ? (
                <div className="space-y-2">
                  <img src={previewUrl} alt="Leaf Preview" className="h-40 mx-auto rounded-xl object-cover shadow-md border border-[#123827]" />
                  <p className="text-xs text-emerald-400 font-bold">Photo Loaded - Click Detect Disease below</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="mx-auto h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 text-2xl border border-emerald-500/20">
                    📤
                  </div>
                  <p className="text-xs font-medium text-slate-300">
                    Drag &amp; drop a leaf image here
                  </p>
                  <p className="text-[10px] text-slate-500">or click to browse files</p>
                </div>
              )}
            </label>

            {/* Detect Button */}
            <button
              onClick={handleDetect}
              disabled={isAnalyzing}
              className="w-full rounded-xl bg-emerald-500 py-3 text-xs font-black text-slate-950 hover:bg-emerald-400 transition shadow-lg flex items-center justify-center gap-2"
            >
              {isAnalyzing ? 'Analyzing Leaf Patterns...' : '🔍 Detect Disease'}
            </button>

            {/* Tips Box matching Image 3 */}
            <div className="p-4 rounded-xl bg-[#071911] border border-[#123827] space-y-2">
              <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <span>📌</span> Tips for best results:
              </h4>
              <ul className="text-[11px] text-slate-400 space-y-1 pl-4 list-disc">
                <li>Use a clear, well-lit photo</li>
                <li>Capture the underside of infected leaf</li>
                <li>Avoid blurry or zoomed-out shots</li>
                <li>One leaf per image works best</li>
              </ul>
            </div>
          </div>

          {/* Right Card: Disease Report Output */}
          <div className="rounded-2xl bg-[#0a2217] border border-[#123827] p-8 shadow-xl flex flex-col items-center justify-center text-center min-h-[380px]">
            {!report ? (
              <div className="space-y-4 max-w-sm">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400 text-3xl border border-emerald-500/20">
                  🍃
                </div>
                <h3 className="font-extrabold text-base text-slate-100">Disease Report</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Upload a leaf image and click &quot;Detect Disease&quot; to see instant AI diagnostics with treatment plans here.
                </p>
              </div>
            ) : (
              <div className="w-full space-y-5 text-left animate-fadeInUp">
                <div className="flex items-center justify-between border-b border-[#123827] pb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-rose-400">
                      DIAGNOSED DISEASE
                    </span>
                    <h3 className="text-xl font-black text-white mt-0.5">{report.disease}</h3>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/30">
                    {report.confidence} Confidence
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-[#071911] border border-[#123827]">
                    <h4 className="font-bold text-slate-200">Symptom Summary</h4>
                    <p className="text-slate-400 text-xs mt-1">{report.description}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#071911] border border-[#123827]">
                    <h4 className="font-bold text-emerald-400">Chemical Spray Recommendation</h4>
                    <p className="text-slate-300 text-xs font-medium mt-1">{report.fungicide}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#071911] border border-[#123827]">
                    <h4 className="font-bold text-amber-400">Organic Remedy</h4>
                    <p className="text-slate-300 text-xs font-medium mt-1">{report.organic}</p>
                  </div>

                  <button
                    onClick={() => switchTab('treatment')}
                    className="w-full rounded-xl bg-emerald-500/20 border border-emerald-500/30 py-2.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500/30 transition text-center"
                  >
                    View Treatment Plan →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: DISEASE HISTORY (Image 4) */}
      {activeTab === 'history' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Card: Simulate Disease Scan */}
            <div className="rounded-2xl bg-[#0a2217] border border-[#123827] p-6 shadow-xl space-y-4">
              <div className="flex items-center gap-2 border-b border-[#123827] pb-3">
                <span>✏️</span>
                <h2 className="font-extrabold text-sm text-slate-100">Simulate Disease Scan</h2>
              </div>

              <form onSubmit={handleSaveScan} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1">Select Disease</label>
                  <select
                    value={selectedDisease}
                    onChange={(e) => setSelectedDisease(e.target.value)}
                    className="w-full rounded-xl bg-[#05130d] border border-[#123827] px-3 py-2.5 text-xs font-semibold text-slate-100 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Early Blight (Tomato)">Early Blight (Tomato)</option>
                    <option value="Yellow Rust (Wheat)">Yellow Rust (Wheat)</option>
                    <option value="Rice Blast (Rice)">Rice Blast (Rice)</option>
                    <option value="Healthy Leaf">Healthy Leaf</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1">Confidence %</label>
                  <input
                    type="number"
                    value={confidenceInput}
                    onChange={(e) => setConfidenceInput(e.target.value)}
                    className="w-full rounded-xl bg-[#05130d] border border-[#123827] px-3 py-2 text-xs font-bold text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-emerald-500 py-3 text-xs font-black text-slate-950 hover:bg-emerald-400 transition shadow-lg"
                >
                  Save Scan
                </button>
              </form>
            </div>

            {/* Right Card: Latest Scan Preview */}
            <div className="rounded-2xl bg-[#0a2217] border border-[#123827] p-6 shadow-xl space-y-4">
              <div className="flex items-center gap-2 border-b border-[#123827] pb-3">
                <span>📜</span>
                <h2 className="font-extrabold text-sm text-slate-100">Latest Scan Preview</h2>
              </div>

              <div className="p-4 rounded-xl bg-[#071911] border border-[#123827] space-y-3">
                <div>
                  <h3 className="font-black text-base text-slate-100">Early Blight</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Crop: <span className="font-bold text-white">Tomato</span> • Severity: <span className="font-bold text-amber-400">Medium</span>
                  </p>
                  <p className="text-xs text-emerald-400 font-bold mt-1">Confidence: 85%</p>
                </div>

                <button
                  onClick={() => switchTab('treatment')}
                  className="w-full rounded-xl bg-emerald-500 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-emerald-400 transition shadow-md"
                >
                  Open Treatment Guide
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Card: Scan History Logs */}
          <div className="rounded-2xl bg-[#0a2217] border border-[#123827] p-6 shadow-xl space-y-4">
            <h3 className="font-extrabold text-sm text-slate-100">Scan History Logs</h3>

            {historyScans.length === 0 ? (
              <p className="text-xs text-slate-500">No scans saved yet.</p>
            ) : (
              <div className="space-y-2">
                {historyScans.map((scan) => (
                  <div key={scan.id} className="p-3 rounded-xl bg-[#071911] border border-[#123827] flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-slate-100">{scan.disease} ({scan.crop})</div>
                      <div className="text-[10px] text-slate-400">{scan.date} • Confidence: {scan.confidence}</div>
                    </div>
                    <button
                      onClick={() => switchTab('treatment')}
                      className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 text-[11px] font-bold border border-emerald-500/30 hover:bg-emerald-500/30"
                    >
                      View
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: TREATMENT LIBRARY (Image 5) */}
      {activeTab === 'treatment' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Card: Actionable Recommendations */}
          <div className="rounded-2xl bg-[#0a2217] border border-[#123827] p-6 shadow-xl space-y-5">
            <div className="flex items-center gap-2 border-b border-[#123827] pb-3">
              <span>📋</span>
              <h2 className="font-extrabold text-sm text-slate-100">Actionable Recommendations</h2>
            </div>

            {/* Selected Disease Info Pill */}
            <div className="p-4 rounded-xl bg-[#071911] border border-[#123827]">
              <h3 className="font-black text-sm text-white">Early Blight</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Crop: <span className="font-bold text-slate-200">Tomato</span> - Scan Confidence: <span className="font-bold text-emerald-400">85%</span>
              </p>
            </div>

            {/* Action Items */}
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-[#071911] border border-[#123827] flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs text-slate-100">Copper fungicide</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Apply as per label; protective equipment required.</p>
                </div>
                <button
                  onClick={() => handleApplyAction('Copper fungicide', 'Apply as per label; protective equipment required.')}
                  className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-black text-slate-950 hover:bg-emerald-400 transition shadow"
                >
                  Apply
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#071911] border border-[#123827] flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs text-slate-100">Remove affected leaves</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Sanitize pruners between cuts.</p>
                </div>
                <button
                  onClick={() => handleApplyAction('Remove affected leaves', 'Sanitize pruners between cuts.')}
                  className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-black text-slate-950 hover:bg-emerald-400 transition shadow"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>

          {/* Right Card: Applied Actions Log */}
          <div className="rounded-2xl bg-[#0a2217] border border-[#123827] p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-2 border-b border-[#123827] pb-3">
              <span className="text-emerald-400">✅</span>
              <h2 className="font-extrabold text-sm text-slate-100">Applied Actions Log</h2>
            </div>

            {appliedActions.length === 0 ? (
              <p className="text-xs text-slate-500 pt-2">
                No actions logged yet. Click &quot;Apply&quot; above to log a treatment action.
              </p>
            ) : (
              <div className="space-y-2">
                {appliedActions.map((act) => (
                  <div key={act.id} className="p-3 rounded-xl bg-[#071911] border border-emerald-500/20 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-emerald-300">✓ {act.title}</span>
                      <span className="text-[10px] text-slate-500">{act.time}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">{act.desc}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default AIDiseaseDetection;
