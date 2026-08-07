import { useState } from 'react';

const INITIAL_ADMIN_PRODUCTS = [
  { id: 1, title: 'Hybrid Tomato Seeds (50g)', category: 'Seeds', price: 120, inventory: 200, status: 'In Stock' },
  { id: 2, title: 'Basmati Rice Seeds (1kg)', category: 'Seeds', price: 340, inventory: 150, status: 'In Stock' },
  { id: 5, title: 'IFFCO DAP Fertilizer 50 kg', category: 'Fertilizers', price: 1350, inventory: 80, status: 'In Stock' },
  { id: 6, title: 'Neem Coated Prilled Urea 45 kg', category: 'Fertilizers', price: 266, inventory: 250, status: 'In Stock' },
  { id: 13, title: '16L Battery Operated Knapsack Sprayer', category: 'Tools', price: 2450, inventory: 30, status: 'In Stock' }
];

const INITIAL_MANDI_PRICES = [
  { crop: 'Tomato', mandi: 'Bowenpally (Hyderabad)', price: 1950, state: 'Telangana', status: 'Active' },
  { crop: 'Mirchi (Red Chili)', mandi: 'Guntur Mirchi Yard', price: 18500, state: 'Andhra Pradesh', status: 'Active' },
  { crop: 'Tomato', mandi: 'Kolar APMC Yard', price: 1820, state: 'Karnataka', status: 'Active' },
  { crop: 'Paddy (Common)', mandi: 'Thanjavur Paddy Yard', price: 2180, state: 'Tamil Nadu', status: 'Active' }
];

function AdminPanel() {
  const [activeTab, setActiveTab] = useState('products'); // products | mandi | orders | analytics
  const [products, setProducts] = useState(INITIAL_ADMIN_PRODUCTS);
  const [mandiPrices, setMandiPrices] = useState(INITIAL_MANDI_PRICES);

  // New product form
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Seeds');
  const [newPrice, setNewPrice] = useState('');
  const [newStock, setNewStock] = useState('');

  // New Mandi rate form
  const [mCrop, setMCrop] = useState('');
  const [mMandi, setMMandi] = useState('');
  const [mPrice, setMPrice] = useState('');
  const [mState, setMState] = useState('Telangana');

  const [notification, setNotification] = useState('');

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newTitle || !newPrice) return;

    const prod = {
      id: Date.now(),
      title: newTitle,
      category: newCategory,
      price: parseFloat(newPrice),
      inventory: parseInt(newStock || '50', 10),
      status: 'In Stock'
    };

    setProducts([prod, ...products]);
    setNewTitle('');
    setNewPrice('');
    setNewStock('');
    setNotification(`✅ Product "${newTitle}" added successfully to catalog!`);
  };

  const handleAddMandiPrice = (e) => {
    e.preventDefault();
    if (!mCrop || !mPrice) return;

    const mandiObj = {
      crop: mCrop,
      mandi: mMandi || 'Local Mandi',
      price: parseFloat(mPrice),
      state: mState,
      status: 'Active'
    };

    setMandiPrices([mandiObj, ...mandiPrices]);
    setMCrop('');
    setMMandi('');
    setMPrice('');
    setNotification(`✅ Updated Mandi price for ${mCrop} (₹${mPrice}/q)!`);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
    setNotification('Product removed from store.');
  };

  return (
    <div className="space-y-6 motion-safe:animate-fadeInUp max-w-7xl mx-auto pb-16 font-sans">
      {/* Admin Header */}
      <div className="bg-[#0a2217] border border-[#123827] p-6 rounded-3xl backdrop-blur-xl shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">System Administration</span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-100 flex items-center gap-2 mt-1">
              <span>👨‍💼</span> AgroAI Admin Management Panel
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Manage product catalog, live Mandi rates, customer orders, and platform revenue
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-extrabold">
              🟢 System Status: Online
            </span>
          </div>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#123827]">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
              activeTab === 'products' ? 'bg-emerald-500 text-slate-950 shadow-lg' : 'bg-[#05130d] text-slate-300 border border-[#123827] hover:bg-[#123827]'
            }`}
          >
            📦 Product Catalog ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('mandi')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
              activeTab === 'mandi' ? 'bg-emerald-500 text-slate-950 shadow-lg' : 'bg-[#05130d] text-slate-300 border border-[#123827] hover:bg-[#123827]'
            }`}
          >
            📈 Mandi Price Management
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
              activeTab === 'analytics' ? 'bg-emerald-500 text-slate-950 shadow-lg' : 'bg-[#05130d] text-slate-300 border border-[#123827] hover:bg-[#123827]'
            }`}
          >
            📊 Platform Analytics
          </button>
        </div>
      </div>

      {notification && (
        <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex justify-between items-center">
          <span>{notification}</span>
          <button onClick={() => setNotification('')} className="text-slate-400 hover:text-white">✕</button>
        </div>
      )}

      {/* PRODUCT MANAGEMENT TAB */}
      {activeTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add Product Form */}
          <div className="bg-[#0a2217] border border-[#123827] p-6 rounded-3xl space-y-4 shadow-xl">
            <h2 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
              <span>➕</span> Add New Product
            </h2>

            <form onSubmit={handleAddProduct} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-bold mb-1">Product Title</label>
                <input
                  type="text"
                  placeholder="e.g. Bio Organic Pesticide 1L"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#05130d] border border-[#123827] text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#05130d] border border-[#123827] text-slate-100 focus:outline-none focus:border-emerald-500"
                  >
                    <option>Seeds</option>
                    <option>Fertilizers</option>
                    <option>Pesticides</option>
                    <option>Tools</option>
                    <option>Irrigation</option>
                    <option>Harvest Bags</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 font-bold mb-1">Price (₹)</label>
                  <input
                    type="number"
                    placeholder="450"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#05130d] border border-[#123827] text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Initial Inventory Stock</label>
                <input
                  type="number"
                  placeholder="100"
                  value={newStock}
                  onChange={(e) => setNewStock(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#05130d] border border-[#123827] text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs hover:bg-emerald-400 transition"
              >
                Add Product to Catalog
              </button>
            </form>
          </div>

          {/* Product List Table */}
          <div className="lg:col-span-2 bg-[#0a2217] border border-[#123827] p-6 rounded-3xl space-y-4 shadow-xl overflow-x-auto">
            <h2 className="text-base font-extrabold text-slate-100">Live Inventory Catalog</h2>

            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-[#05130d] text-slate-400 border-b border-[#123827]">
                <tr>
                  <th className="p-3">Product Name</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Stock</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#123827]">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-[#05130d]/50 transition">
                    <td className="p-3 font-bold text-slate-100">{p.title}</td>
                    <td className="p-3 text-emerald-400 font-semibold">{p.category}</td>
                    <td className="p-3 font-black text-slate-100">₹{p.price}</td>
                    <td className="p-3">{p.inventory} units</td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => deleteProduct(p.id)}
                        className="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-bold hover:bg-rose-500/30"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MANDI PRICE MANAGEMENT TAB */}
      {activeTab === 'mandi' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Mandi Price Form */}
          <div className="bg-[#0a2217] border border-[#123827] p-6 rounded-3xl space-y-4 shadow-xl">
            <h2 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
              <span>📈</span> Update Mandi Rate
            </h2>

            <form onSubmit={handleAddMandiPrice} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-bold mb-1">Crop Name</label>
                <input
                  type="text"
                  placeholder="e.g. Tomato / Mirchi / Paddy"
                  value={mCrop}
                  onChange={(e) => setMCrop(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#05130d] border border-[#123827] text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Mandi / Market Yard</label>
                <input
                  type="text"
                  placeholder="e.g. Bowenpally Mandi"
                  value={mMandi}
                  onChange={(e) => setMMandi(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#05130d] border border-[#123827] text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">State</label>
                  <select
                    value={mState}
                    onChange={(e) => setMState(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#05130d] border border-[#123827] text-slate-100 focus:outline-none focus:border-emerald-500"
                  >
                    <option>Telangana</option>
                    <option>Andhra Pradesh</option>
                    <option>Karnataka</option>
                    <option>Tamil Nadu</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 font-bold mb-1">Rate (₹ / QuintaL)</label>
                  <input
                    type="number"
                    placeholder="2100"
                    value={mPrice}
                    onChange={(e) => setMPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#05130d] border border-[#123827] text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs hover:bg-emerald-400 transition"
              >
                Publish Live Mandi Rate
              </button>
            </form>
          </div>

          {/* Mandi Rates List */}
          <div className="lg:col-span-2 bg-[#0a2217] border border-[#123827] p-6 rounded-3xl space-y-4 shadow-xl overflow-x-auto">
            <h2 className="text-base font-extrabold text-slate-100">Live AGMARKNET Feed Entries</h2>

            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-[#05130d] text-slate-400 border-b border-[#123827]">
                <tr>
                  <th className="p-3">Crop</th>
                  <th className="p-3">Mandi Market</th>
                  <th className="p-3">State</th>
                  <th className="p-3">Price / Q</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#123827]">
                {mandiPrices.map((m, idx) => (
                  <tr key={idx} className="hover:bg-[#05130d]/50 transition">
                    <td className="p-3 font-bold text-slate-100">{m.crop}</td>
                    <td className="p-3 text-slate-300">{m.mandi}</td>
                    <td className="p-3 text-emerald-400 font-semibold">{m.state}</td>
                    <td className="p-3 font-black text-emerald-300">₹{m.price.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* PLATFORM ANALYTICS TAB */}
      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#0a2217] border border-[#123827] p-6 rounded-3xl space-y-2">
            <span className="text-xs font-bold text-slate-400">Total Registered Farmers</span>
            <div className="text-3xl font-black text-slate-100">14,280</div>
            <span className="text-[10px] text-emerald-400 font-bold">▲ +12% this month</span>
          </div>

          <div className="bg-[#0a2217] border border-[#123827] p-6 rounded-3xl space-y-2">
            <span className="text-xs font-bold text-slate-400">Marketplace Transactions</span>
            <div className="text-3xl font-black text-emerald-400">₹18,42,900</div>
            <span className="text-[10px] text-emerald-400 font-bold">▲ 98.4% success rate</span>
          </div>

          <div className="bg-[#0a2217] border border-[#123827] p-6 rounded-3xl space-y-2">
            <span className="text-xs font-bold text-slate-400">AI Leaf Scans Processed</span>
            <div className="text-3xl font-black text-slate-100">38,910</div>
            <span className="text-[10px] text-emerald-400 font-bold">96.8% Model Accuracy</span>
          </div>

          <div className="bg-[#0a2217] border border-[#123827] p-6 rounded-3xl space-y-2">
            <span className="text-xs font-bold text-slate-400">Active Mandi Feeds</span>
            <div className="text-3xl font-black text-slate-100">142 Mandis</div>
            <span className="text-[10px] text-emerald-400 font-bold">4 States Live</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;
