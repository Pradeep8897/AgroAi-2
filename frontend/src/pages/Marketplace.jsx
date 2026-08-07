import { useEffect, useMemo, useState } from 'react';
import marketplaceApi from '../services/marketplace';

const ALL_DEFAULT_PRODUCTS = [
  // Seeds (category_id: 1)
  { id: 1, title: 'Hybrid Tomato Seeds (50g)', description: 'High-yield disease resistant hybrid tomato seeds.', category_id: 1, category_name: 'Seeds', product_type: 'Seeds', price: 120.0, inventory: 200, image_url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80' },
  { id: 2, title: 'Basmati Rice Seeds (1kg)', description: 'Premium long-grain basmati paddy seeds.', category_id: 1, category_name: 'Seeds', product_type: 'Seeds', price: 340.0, inventory: 150, image_url: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80' },
  { id: 3, title: 'Certified Wheat Seeds HD-2967 (5kg)', description: 'Certified high germination wheat seeds for Rabi season.', category_id: 1, category_name: 'Seeds', product_type: 'Seeds', price: 420.0, inventory: 300, image_url: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80' },
  { id: 4, title: 'Cotton Hybrid Seeds (475g)', description: 'Bollgard-II cotton seeds with pest resistance.', category_id: 1, category_name: 'Seeds', product_type: 'Seeds', price: 850.0, inventory: 120, image_url: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=600&q=80' },

  // Fertilizers (category_id: 2)
  { id: 5, title: 'IFFCO DAP Fertilizer 50 kg', description: 'Diammonium phosphate, essential for root development.', category_id: 2, category_name: 'Fertilizers', product_type: 'Fertilizers', price: 1350.0, inventory: 80, image_url: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=600&q=80' },
  { id: 6, title: 'Neem Coated Prilled Urea 45 kg', description: 'Slow-release nitrogen top-dressing fertilizer.', category_id: 2, category_name: 'Fertilizers', product_type: 'Fertilizers', price: 266.0, inventory: 250, image_url: 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=600&q=80' },
  { id: 7, title: 'NPK 19:19:19 Soluble Fertilizer 1 kg', description: '100% water soluble NPK foliar spray.', category_id: 2, category_name: 'Fertilizers', product_type: 'Fertilizers', price: 180.0, inventory: 140, image_url: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80' },
  { id: 8, title: 'Organic Bio-Compost 50 kg', description: 'Enriched organic compost for soil fertility.', category_id: 2, category_name: 'Fertilizers', product_type: 'Fertilizers', price: 450.0, inventory: 90, image_url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80' },

  // Pesticides (category_id: 3)
  { id: 9, title: 'Chlorpyrifos 50% EC Insecticide (500ml)', description: 'Broad-spectrum soil & crop pest control spray.', category_id: 3, category_name: 'Pesticides', product_type: 'Pesticides', price: 320.0, inventory: 60, image_url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80' },
  { id: 10, title: 'Copper Oxychloride 50% WP Fungicide (500g)', description: 'Effective against early blight & leaf spots.', category_id: 3, category_name: 'Pesticides', product_type: 'Pesticides', price: 290.0, inventory: 85, image_url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80' },
  { id: 11, title: 'Pure Cold Pressed Neem Oil (1 L)', description: 'Organic eco-friendly neem pest repellent spray.', category_id: 3, category_name: 'Pesticides', product_type: 'Pesticides', price: 350.0, inventory: 110, image_url: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80' },

  // Tools (category_id: 4)
  { id: 12, title: 'Heavy Duty Steel Farm Hoe & Spade', description: 'Forged carbon steel hand tool for weeding & tilling.', category_id: 4, category_name: 'Tools', product_type: 'Tools', price: 450.0, inventory: 45, image_url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&q=80' },
  { id: 13, title: '16L Battery Operated Knapsack Sprayer', description: 'Rechargeable electric pressure sprayer for crops.', category_id: 4, category_name: 'Tools', product_type: 'Equipment', price: 2450.0, inventory: 30, image_url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80' },
  { id: 14, title: 'Stainless Steel Pruning Shears', description: 'Sharp bypass pruner for horticulture & branches.', category_id: 4, category_name: 'Tools', product_type: 'Tools', price: 320.0, inventory: 75, image_url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&q=80' },

  // Irrigation (category_id: 5)
  { id: 15, title: 'Drip Irrigation Pipe Roll 16mm (100m)', description: 'UV resistant HDPE drip lateral tubing roll.', category_id: 5, category_name: 'Irrigation', product_type: 'Equipment', price: 1250.0, inventory: 40, image_url: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=600&q=80' },
  { id: 16, title: 'Micro Drip Emitters & Joiners Kit (50 Pcs)', description: 'Adjustable flow drip emitters for vegetables.', category_id: 5, category_name: 'Irrigation', product_type: 'Equipment', price: 680.0, inventory: 100, image_url: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=600&q=80' },
  { id: 17, title: 'Submersible Water Pump 1.5 HP', description: 'Heavy duty borewell irrigation pump motor.', category_id: 5, category_name: 'Irrigation', product_type: 'Equipment', price: 8900.0, inventory: 15, image_url: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=600&q=80' },

  // Harvest Bags (category_id: 6)
  { id: 18, title: 'Jute Gunny Bags for Grain (Pack of 10)', description: 'Breathable natural jute bags 50 kg capacity.', category_id: 6, category_name: 'Harvest Bags', product_type: 'Equipment', price: 550.0, inventory: 200, image_url: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80' },
  { id: 19, title: 'Woven HDPE Crop Storage Bags (Pack of 25)', description: 'Durable tear-resistant bags for paddy & wheat.', category_id: 6, category_name: 'Harvest Bags', product_type: 'Equipment', price: 620.0, inventory: 180, image_url: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80' },
  { id: 20, title: 'Ventilated Mesh Bags for Tomato (Pack of 50)', description: 'Net mesh bags for onion, garlic & tomato transit.', category_id: 6, category_name: 'Harvest Bags', product_type: 'Equipment', price: 450.0, inventory: 250, image_url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80' },
  { id: 21, title: 'UV Tarpaulin Sheet 12x18 ft', description: 'Waterproof heavy-duty tarp sheet for crop drying.', category_id: 6, category_name: 'Harvest Bags', product_type: 'Equipment', price: 1450.0, inventory: 50, image_url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80' }
];

const DEFAULT_CATEGORIES = [
  { id: 1, name: 'Seeds' },
  { id: 2, name: 'Fertilizers' },
  { id: 3, name: 'Pesticides' },
  { id: 4, name: 'Tools' },
  { id: 5, name: 'Irrigation' },
  { id: 6, name: 'Harvest Bags' }
];

function Marketplace() {
  const [products, setProducts] = useState(ALL_DEFAULT_PRODUCTS);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);

  // PAYMENT MODAL STATES
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('upi'); // upi | card | netbanking | cod
  const [upiVpa, setUpiVpa] = useState('farmer@upi');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [invoiceData, setInvoiceData] = useState(null);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const [filters, setFilters] = useState({ search: '', category_id: '', product_type: '', min_price: '', max_price: '' });
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [notification, setNotification] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const totalItems = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const totalAmount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity * (item.product?.price ?? 0), 0), [cart]);

  const filterDefaultProducts = (list, filterObj) => {
    let result = [...list];

    if (filterObj.search?.trim()) {
      const q = filterObj.search.toLowerCase();
      result = result.filter((p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category_name.toLowerCase().includes(q)
      );
    }

    if (filterObj.category_id && filterObj.category_id !== 'all') {
      const catObj = DEFAULT_CATEGORIES.find((c) => String(c.id) === String(filterObj.category_id) || c.name.toLowerCase() === String(filterObj.category_id).toLowerCase());
      if (catObj) {
        result = result.filter((p) => p.category_name.toLowerCase() === catObj.name.toLowerCase());
      }
    }

    if (filterObj.product_type) {
      result = result.filter((p) =>
        p.product_type.toLowerCase() === filterObj.product_type.toLowerCase() ||
        p.category_name.toLowerCase().includes(filterObj.product_type.toLowerCase())
      );
    }

    if (filterObj.min_price) {
      result = result.filter((p) => p.price >= parseFloat(filterObj.min_price));
    }
    if (filterObj.max_price) {
      result = result.filter((p) => p.price <= parseFloat(filterObj.max_price));
    }

    return result;
  };

  const updateLocalCartState = (newCart) => {
    setCart(newCart);
    localStorage.setItem('agroai_cart', JSON.stringify(newCart));
    const totalCount = newCart.reduce((sum, item) => sum + item.quantity, 0);
    localStorage.setItem('agroai_cart_count', String(totalCount));
    window.dispatchEvent(new Event('agroai_cart_updated'));
  };

  const loadData = async () => {
    setIsLoading(true);
    setError('');

    try {
      const [categoriesRes, productsRes, cartRes, ordersRes] = await Promise.all([
        marketplaceApi.listCategories().catch(() => null),
        marketplaceApi.listProducts(filters).catch(() => null),
        marketplaceApi.getCart().catch(() => null),
        marketplaceApi.getOrders().catch(() => null)
      ]);

      const cats = categoriesRes?.data?.categories;
      setCategories(cats && cats.length > 0 ? cats : DEFAULT_CATEGORIES);

      const prods = productsRes?.data?.products;
      if (prods && prods.length > 0) {
        setProducts(prods);
      } else {
        setProducts(filterDefaultProducts(ALL_DEFAULT_PRODUCTS, filters));
      }

      if (cartRes?.data?.cart && cartRes.data.cart.length > 0) {
        updateLocalCartState(cartRes.data.cart);
      }
      if (ordersRes?.data?.orders) {
        setOrders(ordersRes.data.orders);
      }
    } catch {
      setCategories(DEFAULT_CATEGORIES);
      setProducts(filterDefaultProducts(ALL_DEFAULT_PRODUCTS, filters));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const savedCart = localStorage.getItem('agroai_cart');
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          setCart(parsed);
          const totalCount = parsed.reduce((sum, item) => sum + item.quantity, 0);
          localStorage.setItem('agroai_cart_count', String(totalCount));
        }
      } catch {}
    }
    loadData().catch(() => {});
  }, []);

  const searchProducts = async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await marketplaceApi.listProducts(filters);
      const list = response.data?.products;
      if (list && list.length > 0) {
        setProducts(list);
      } else {
        setProducts(filterDefaultProducts(ALL_DEFAULT_PRODUCTS, filters));
      }
    } catch {
      setProducts(filterDefaultProducts(ALL_DEFAULT_PRODUCTS, filters));
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = async (product) => {
    setError('');
    setNotification('');

    let updatedCart = [...cart];
    const existingIndex = updatedCart.findIndex((item) => item.product.id === product.id);

    if (existingIndex > -1) {
      updatedCart[existingIndex] = {
        ...updatedCart[existingIndex],
        quantity: updatedCart[existingIndex].quantity + 1
      };
    } else {
      updatedCart.push({ id: Date.now(), product, quantity: 1 });
    }

    updateLocalCartState(updatedCart);
    setNotification(`✅ ${product.title} added to cart!`);

    try {
      await marketplaceApi.addCartItem({ product_id: product.id, quantity: 1 });
    } catch {}
  };

  const updateQuantity = async (itemId, quantity) => {
    setError('');
    setNotification('');

    let updatedCart = cart
      .map((item) => (item.id === itemId ? { ...item, quantity } : item))
      .filter((item) => item.quantity > 0);

    updateLocalCartState(updatedCart);

    try {
      if (quantity <= 0) {
        await marketplaceApi.removeCartItem(itemId);
      } else {
        await marketplaceApi.updateCartItem(itemId, { quantity });
      }
    } catch {}
  };

  const openPaymentModal = () => {
    if (cart.length === 0) return;
    setPaymentModalOpen(true);
  };

  const processPayment = () => {
    setIsProcessingPayment(true);
    setTimeout(() => {
      const orderId = Math.floor(100000 + Math.random() * 900000);
      const txnId = `TXN_${Math.floor(10000000 + Math.random() * 90000000)}`;
      
      const newOrder = {
        id: orderId,
        txn_id: txnId,
        created_at: new Date().toISOString(),
        status: 'Paid & Confirmed',
        payment_method: paymentMethod.toUpperCase(),
        total: totalAmount,
        items: [...cart]
      };

      setOrders((prev) => [newOrder, ...prev]);
      setInvoiceData(newOrder);
      updateLocalCartState([]);
      setIsProcessingPayment(false);
      setPaymentModalOpen(false);
      setNotification(`🎉 Payment Successful! Order #${orderId} confirmed.`);
    }, 2000);
  };

  const applyCategoryFilter = (categoryId) => {
    setSelectedCategory(categoryId);
    const newFilters = { ...filters, category_id: categoryId === 'all' ? '' : categoryId };
    setFilters(newFilters);
    setProducts(filterDefaultProducts(ALL_DEFAULT_PRODUCTS, newFilters));
  };

  useEffect(() => {
    searchProducts();
  }, [filters.category_id, filters.product_type, filters.min_price, filters.max_price]);

  return (
    <div className="min-h-screen bg-[#05130d] p-4 sm:p-6 text-slate-100 font-sans pb-16">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* HEADER */}
        <header className="rounded-3xl bg-[#0a2217] border border-[#123827] p-6 shadow-2xl backdrop-blur-xl motion-safe:animate-fadeInUp">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Agricultural E-Commerce</span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-100 flex items-center gap-2 mt-1">
                <span>🛒</span> AgroAI Farmer Marketplace
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Certified seeds, fertilizers, pesticides, farm tools &amp; irrigation equipment delivered to your farm
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="px-4 py-2 rounded-xl bg-[#05130d] border border-[#123827] text-xs font-extrabold text-emerald-400">
                🛒 {totalItems} Items in Cart
              </span>
              <span className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-xs font-extrabold text-emerald-300">
                ₹{totalAmount.toLocaleString('en-IN')} Total
              </span>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-[#123827]">
            <button
              onClick={() => applyCategoryFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
                selectedCategory === 'all'
                  ? 'bg-emerald-500 text-slate-950 shadow-lg'
                  : 'bg-[#05130d] text-slate-300 border border-[#123827] hover:bg-[#123827]'
              }`}
            >
              All Categories
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => applyCategoryFilter(c.id)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
                  String(selectedCategory) === String(c.id)
                    ? 'bg-emerald-500 text-slate-950 shadow-lg'
                    : 'bg-[#05130d] text-slate-300 border border-[#123827] hover:bg-[#123827]'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </header>

        {/* Notifications & Error alerts */}
        {notification && (
          <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex justify-between items-center">
            <span>{notification}</span>
            <button onClick={() => setNotification('')} className="text-slate-400 hover:text-white">✕</button>
          </div>
        )}

        {/* SEARCH & FILTERS ROW */}
        <div className="rounded-3xl bg-[#0a2217] border border-[#123827] p-4 flex flex-col md:flex-row items-center gap-3">
          <input
            type="text"
            placeholder="Search certified seeds, DAP fertilizer, neem oil..."
            value={filters.search}
            onChange={(e) => {
              const val = e.target.value;
              setFilters((prev) => ({ ...prev, search: val }));
              setProducts(filterDefaultProducts(ALL_DEFAULT_PRODUCTS, { ...filters, search: val }));
            }}
            className="w-full flex-1 px-4 py-2.5 rounded-xl bg-[#05130d] border border-[#123827] text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />

          <div className="flex w-full md:w-auto items-center gap-2">
            <input
              type="number"
              placeholder="Min ₹"
              value={filters.min_price}
              onChange={(e) => setFilters((prev) => ({ ...prev, min_price: e.target.value }))}
              className="w-24 px-3 py-2.5 rounded-xl bg-[#05130d] border border-[#123827] text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
            />
            <span className="text-slate-500 text-xs">-</span>
            <input
              type="number"
              placeholder="Max ₹"
              value={filters.max_price}
              onChange={(e) => setFilters((prev) => ({ ...prev, max_price: e.target.value }))}
              className="w-24 px-3 py-2.5 rounded-xl bg-[#05130d] border border-[#123827] text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* MAIN MARKET CONTENT GRID */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* PRODUCT CATALOG GRID (2 Columns) */}
          <main className="lg:col-span-2 space-y-6">
            {isLoading ? (
              <div className="p-12 text-center bg-[#0a2217] rounded-3xl border border-[#123827] text-slate-400 animate-pulse text-xs">
                Loading products catalog...
              </div>
            ) : products.length === 0 ? (
              <div className="p-12 text-center bg-[#0a2217] rounded-3xl border border-[#123827] text-slate-400 text-xs">
                No products found matching filters.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {products.map((product) => (
                  <article
                    key={product.id}
                    className="bg-[#0a2217] border border-[#123827] rounded-3xl overflow-hidden hover:border-emerald-500/40 transition shadow-xl flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-48 w-full bg-[#05130d] overflow-hidden">
                        <img
                          src={product.image_url}
                          alt={product.title}
                          className="h-full w-full object-cover transition hover:scale-105 duration-300"
                        />
                        <button
                          onClick={() => toggleWishlist(product.id)}
                          className="absolute top-3 right-3 h-8 w-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-xs"
                        >
                          {wishlist.includes(product.id) ? '❤️' : '🤍'}
                        </button>
                        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-extrabold uppercase">
                          {product.category_name}
                        </span>
                      </div>

                      <div className="p-5 space-y-2">
                        <h2 className="text-base font-extrabold text-slate-100">{product.title}</h2>
                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{product.description}</p>
                      </div>
                    </div>

                    <div className="p-5 pt-0 flex items-center justify-between border-t border-[#123827] mt-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-slate-500 block">Price</span>
                        <span className="text-lg font-black text-emerald-400">₹{product.price.toLocaleString('en-IN')}</span>
                      </div>

                      <button
                        onClick={() => addToCart(product)}
                        className="px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition flex items-center gap-1.5 shadow-lg"
                      >
                        <span>🛒</span> Add to Cart
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </main>

          {/* SHOPPING CART & ORDERS SIDEBAR */}
          <main className="space-y-6">
            {/* CART CONTAINER */}
            <section className="rounded-3xl bg-[#0a2217] border border-[#123827] p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-[#123827] pb-4">
                <div>
                  <h2 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
                    <span>🛒</span> Shopping Cart
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">{cart.length} item species in cart</p>
                </div>

                {cart.length > 0 && (
                  <button
                    onClick={() => updateLocalCartState([])}
                    className="text-xs font-bold text-rose-400 hover:underline"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Cart Items List */}
              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {cart.length > 0 ? (
                  cart.map((item) => (
                    <div key={item.id} className="p-3 rounded-2xl bg-[#05130d] border border-[#123827] flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-3">
                        <img src={item.product?.image_url} alt={item.product?.title} className="h-10 w-10 rounded-xl object-cover" />
                        <div>
                          <h4 className="font-bold text-slate-100 truncate w-32">{item.product?.title}</h4>
                          <span className="text-emerald-400 font-extrabold">₹{item.product?.price}</span>
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="h-6 w-6 rounded-lg bg-[#123827] text-slate-200 font-extrabold hover:bg-emerald-500/20"
                        >
                          -
                        </button>
                        <span className="font-bold text-slate-100 px-1">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="h-6 w-6 rounded-lg bg-[#123827] text-slate-200 font-extrabold hover:bg-emerald-500/20"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center text-xs text-slate-500 border border-dashed border-[#123827] rounded-2xl">
                    Your cart is empty. Add products above.
                  </div>
                )}
              </div>

              {/* Cart Summary & Checkout */}
              {cart.length > 0 && (
                <div className="pt-4 border-t border-[#123827] space-y-3">
                  <div className="flex justify-between items-center text-xs text-slate-400">
                    <span>Subtotal:</span>
                    <span className="font-bold text-slate-200">₹{totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-400">
                    <span>Delivery Charges:</span>
                    <span className="font-bold text-emerald-400">FREE 🚚</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-extrabold text-slate-100 pt-2 border-t border-[#123827]">
                    <span>Total Amount:</span>
                    <span className="text-emerald-400 text-lg font-black">₹{totalAmount.toLocaleString('en-IN')}</span>
                  </div>

                  <button
                    onClick={openPaymentModal}
                    className="w-full py-3 rounded-2xl bg-emerald-500 text-slate-950 font-black text-xs hover:bg-emerald-400 transition shadow-xl flex items-center justify-center gap-2"
                  >
                    <span>💳</span> Proceed to Payment (₹{totalAmount.toLocaleString('en-IN')})
                  </button>
                </div>
              )}
            </section>

            {/* RECENT ORDERS */}
            <section className="rounded-3xl bg-[#0a2217] border border-[#123827] p-6 shadow-xl space-y-4">
              <h2 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
                <span>📦</span> Recent Orders &amp; Invoices
              </h2>
              <div className="space-y-3 max-h-72 overflow-y-auto">
                {orders.length > 0 ? (
                  orders.map((ord) => (
                    <div key={ord.id} className="p-3.5 rounded-2xl bg-[#05130d] border border-[#123827] space-y-2 text-xs">
                      <div className="flex justify-between items-center">
                        <span className="font-extrabold text-slate-100">Order #{ord.id}</span>
                        <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 font-extrabold text-[10px]">
                          {ord.status}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-slate-400 text-[11px]">
                        <span>Txn: {ord.txn_id || 'TXN_SIMULATED'}</span>
                        <span className="font-extrabold text-emerald-400">₹{ord.total?.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center text-xs text-slate-500 border border-dashed border-[#123827] rounded-2xl">
                    No orders placed yet.
                  </div>
                )}
              </div>
            </section>
          </main>
        </section>
      </div>

      {/* PAYMENT GATEWAY MODAL (RAZORPAY / UPI SIMULATION) */}
      {paymentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl bg-[#0a2217] border border-[#123827] p-6 shadow-2xl space-y-6">
            <div className="flex justify-between items-center border-b border-[#123827] pb-3">
              <div>
                <span className="text-[10px] font-extrabold uppercase text-emerald-400">Secure Payment Gateway</span>
                <h3 className="text-lg font-black text-slate-100">Checkout ₹{totalAmount.toLocaleString('en-IN')}</h3>
              </div>
              <button onClick={() => setPaymentModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            {/* Payment Method Selector Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                onClick={() => setPaymentMethod('upi')}
                className={`p-3 rounded-2xl border text-center transition flex flex-col items-center gap-1 ${
                  paymentMethod === 'upi' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold' : 'bg-[#05130d] border-[#123827] text-slate-400'
                }`}
              >
                <span className="text-lg">📱</span>
                <span className="text-[11px]">UPI / QR</span>
              </button>
              <button
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-2xl border text-center transition flex flex-col items-center gap-1 ${
                  paymentMethod === 'card' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold' : 'bg-[#05130d] border-[#123827] text-slate-400'
                }`}
              >
                <span className="text-lg">💳</span>
                <span className="text-[11px]">Cards</span>
              </button>
              <button
                onClick={() => setPaymentMethod('netbanking')}
                className={`p-3 rounded-2xl border text-center transition flex flex-col items-center gap-1 ${
                  paymentMethod === 'netbanking' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold' : 'bg-[#05130d] border-[#123827] text-slate-400'
                }`}
              >
                <span className="text-lg">🏛️</span>
                <span className="text-[11px]">NetBanking</span>
              </button>
              <button
                onClick={() => setPaymentMethod('cod')}
                className={`p-3 rounded-2xl border text-center transition flex flex-col items-center gap-1 ${
                  paymentMethod === 'cod' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold' : 'bg-[#05130d] border-[#123827] text-slate-400'
                }`}
              >
                <span className="text-lg">💵</span>
                <span className="text-[11px]">COD</span>
              </button>
            </div>

            {/* Payment Method Details */}
            <div className="bg-[#05130d] p-4 rounded-2xl border border-[#123827] space-y-3 text-xs">
              {paymentMethod === 'upi' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-300">Scan QR Code or Enter VPA</span>
                    <span className="text-emerald-400 font-bold text-[10px]">GPay / PhonePe / Paytm</span>
                  </div>
                  <input
                    type="text"
                    value={upiVpa}
                    onChange={(e) => setUpiVpa(e.target.value)}
                    placeholder="Enter UPI ID (e.g. farmer@okicici)"
                    className="w-full px-3 py-2 rounded-xl bg-[#0a2217] border border-[#123827] text-slate-100 text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder="Card Number (4532 **** **** 8492)"
                    className="w-full px-3 py-2 rounded-xl bg-[#0a2217] border border-[#123827] text-slate-100 text-xs focus:outline-none focus:border-emerald-500"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="px-3 py-2 rounded-xl bg-[#0a2217] border border-[#123827] text-slate-100 text-xs focus:outline-none focus:border-emerald-500"
                    />
                    <input
                      type="password"
                      placeholder="CVV"
                      className="px-3 py-2 rounded-xl bg-[#0a2217] border border-[#123827] text-slate-100 text-xs focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'netbanking' && (
                <select className="w-full px-3 py-2 rounded-xl bg-[#0a2217] border border-[#123827] text-slate-100 text-xs focus:outline-none focus:border-emerald-500">
                  <option>State Bank of India (SBI)</option>
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>Axis Bank</option>
                </select>
              )}

              {paymentMethod === 'cod' && (
                <p className="text-slate-300 leading-relaxed">
                  Pay cash directly to delivery personnel upon arrival at your farm doorstep.
                </p>
              )}
            </div>

            {/* Pay Button */}
            <button
              disabled={isProcessingPayment}
              onClick={processPayment}
              className="w-full py-3.5 rounded-2xl bg-emerald-500 text-slate-950 font-black text-xs hover:bg-emerald-400 transition shadow-xl flex items-center justify-center gap-2"
            >
              {isProcessingPayment ? (
                <span className="animate-pulse">Processing Payment with Bank Gateway...</span>
              ) : (
                <span>Confirm &amp; Pay ₹{totalAmount.toLocaleString('en-IN')} 🔒</span>
              )}
            </button>
          </div>
        </div>
      )}

      {/* TAX INVOICE RECEIPT MODAL */}
      {invoiceData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl bg-[#0a2217] border border-[#123827] p-6 shadow-2xl space-y-4">
            <div className="text-center space-y-1">
              <span className="text-3xl">🎉</span>
              <h3 className="text-lg font-black text-slate-100">AgroAI Tax Invoice</h3>
              <p className="text-xs text-emerald-400 font-bold">Payment Status: PAID ✅</p>
            </div>

            <div className="bg-[#05130d] p-4 rounded-2xl border border-[#123827] space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Order ID:</span>
                <span className="font-bold text-slate-200">#{invoiceData.id}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Transaction ID:</span>
                <span className="font-bold text-emerald-400">{invoiceData.txn_id}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Payment Method:</span>
                <span className="font-bold text-slate-200">{invoiceData.payment_method}</span>
              </div>
              <div className="flex justify-between text-slate-400 pt-2 border-t border-[#123827]">
                <span>Total Amount Paid:</span>
                <span className="font-black text-emerald-400 text-sm">₹{invoiceData.total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              onClick={() => setInvoiceData(null)}
              className="w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition"
            >
              Done / Close Invoice
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Marketplace;
