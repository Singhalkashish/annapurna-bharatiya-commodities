"use client";

import { useMemo, useState } from "react";

const products = [
  { id: 1, name: "Premium Whole Wheat Flour", category: "Flour & Grains", size: "5 kg", price: 285, note: "Stone-ground style everyday staple", tone: "wheat", tag: "Bestseller", initials: "ATTA" },
  { id: 2, name: "Multi-Grain Flour", category: "Flour & Grains", size: "1 kg", price: 115, note: "A wholesome blend for daily rotis", tone: "grain", tag: "Wholesome pick", initials: "GRAIN" },
  { id: 3, name: "Cold-Pressed Groundnut Oil", category: "Cooking Oils", size: "1 L", price: 245, note: "Rich, nutty flavour for your kitchen", tone: "oil", tag: "Kitchen essential", initials: "OIL" },
  { id: 4, name: "Mustard Oil", category: "Cooking Oils", size: "1 L", price: 190, note: "Bold aroma for traditional cooking", tone: "mustard", tag: "Everyday choice", initials: "MUSTARD" },
  { id: 5, name: "Turmeric Powder", category: "Spices & Masalas", size: "200 g", price: 85, note: "Warm colour and earthy flavour", tone: "turmeric", tag: "Pantry staple", initials: "TURMERIC" },
  { id: 6, name: "Red Chilli Powder", category: "Spices & Masalas", size: "200 g", price: 95, note: "A balanced kick for everyday meals", tone: "chilli", tag: "Full of flavour", initials: "CHILLI" },
  { id: 7, name: "Coriander Powder", category: "Spices & Masalas", size: "200 g", price: 75, note: "Fresh, citrusy notes for curries", tone: "coriander", tag: "Daily favourite", initials: "CORIANDER" },
  { id: 8, name: "Cumin Seeds", category: "Whole Spices", size: "100 g", price: 65, note: "Aromatic whole spice for tadka", tone: "cumin", tag: "Whole spice", initials: "CUMIN" },
];

const categories = ["All products", "Flour & Grains", "Cooking Oils", "Spices & Masalas", "Whole Spices"];
const money = n => `₹${n.toLocaleString("en-IN")}`;

function Pack({ product }) {
  return <div className={`pack-scene ${product.tone}`}>
    <div className="pack-shadow" />
    <div className="pack">
      <div className="pack-top"><span>ANNAPURNA</span><i>✳</i></div>
      <div className="pack-center"><small>BHARATIYA COMMODITIES</small><b>{product.initials}</b><em>THE EVERYDAY PANTRY</em></div>
      <div className="pack-bottom"><span>PURE • QUALITY • TRUST</span><span>{product.size}</span></div>
    </div>
    <span className="decor decor-one">✳</span><span className="decor decor-two">✦</span>
  </div>;
}

export default function Home() {
  const [category, setCategory] = useState("All products");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "" });
  const [orderReady, setOrderReady] = useState(false);

  const visible = useMemo(() => products.filter(p =>
    (category === "All products" || p.category === category) &&
    `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase())
  ), [category, query]);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartItems = products.filter(p => cart[p.id]).map(p => ({ ...p, qty: cart[p.id] }));
  const total = cartItems.reduce((sum, p) => sum + p.price * p.qty, 0);

  function changeQty(id, delta) {
    setCart(old => {
      const next = { ...old };
      const value = (next[id] || 0) + delta;
      if (value <= 0) delete next[id]; else next[id] = value;
      return next;
    });
    setOrderReady(false);
  }

  function prepareOrder(e) {
    e.preventDefault();
    const lines = cartItems.map(p => `${p.name} (${p.size}) x ${p.qty} = ${money(p.price * p.qty)}`).join("\n");
    const body = `Hello Annapurna team,\n\nI would like to enquire about placing this order:\n\n${lines}\n\nEstimated total: ${money(total)}\n\nName: ${customer.name}\nPhone: ${customer.phone}\nDelivery address: ${customer.address}\n\nPlease confirm availability, final pricing and delivery details.`;
    window.location.href = `mailto:?subject=${encodeURIComponent("Product order enquiry — Annapurna")}&body=${encodeURIComponent(body)}`;
    setOrderReady(true);
  }

  return <main>
    <div className="topline"><span>GOOD FOOD STARTS WITH GOOD INGREDIENTS</span><span>JAIPUR, RAJASTHAN · INDIA</span></div>
    <header className="site-header">
      <a className="logo" href="#home"><span className="logo-seal">A</span><span><b>ANNAPURNA</b><small>BHARATIYA COMMODITIES</small></span></a>
      <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">☰</button>
      <nav className={mobileOpen ? "nav nav-open" : "nav"}>
        <a href="#shop" onClick={() => setMobileOpen(false)}>Shop</a><a href="#about" onClick={() => setMobileOpen(false)}>Our story</a><a href="#promise" onClick={() => setMobileOpen(false)}>Our promise</a><a href="#contact" onClick={() => setMobileOpen(false)}>Contact</a>
      </nav>
      <button className="cart-button" onClick={() => setCartOpen(true)}><span>Bag</span><b>{count}</b></button>
    </header>

    <section className="hero" id="home">
      <div className="hero-content">
        <div className="eyebrow"><span/> FROM THE HEART OF THE INDIAN KITCHEN</div>
        <h1>Everyday goodness.<br/><i>Made to be shared.</i></h1>
        <p>Bring home the ingredients that make every meal feel like home — from wholesome flours and cooking oils to flavourful spices.</p>
        <div className="hero-buttons"><a className="btn btn-dark" href="#shop">Shop the collection <span>↗</span></a><a className="under-link" href="#about">Get to know us</a></div>
        <div className="hero-foot"><span>✳</span> GOODNESS FOR YOUR EVERYDAY TABLE</div>
      </div>
      <div className="hero-visual">
        <div className="hero-sun"/><div className="hero-kicker">THE ANNAPURNA<br/>PANTRY EDIT</div>
        <div className="hero-bowl"><div className="bowl-grain">✳ &nbsp; ✳ &nbsp; ✳</div></div>
        <div className="hero-pack hero-pack-a"><span>ANNAPURNA</span><b>FLOUR</b><small>WHOLE WHEAT</small></div>
        <div className="hero-pack hero-pack-b"><span>ANNAPURNA</span><b>SPICES</b><small>PURE FLAVOUR</small></div>
        <div className="hero-stamp">A LITTLE<br/>MORE<br/><i>GOODNESS</i></div>
        <div className="hero-caption">FAMILIAR INGREDIENTS. A FRESH START.</div>
      </div>
    </section>

    <section className="benefits"><div><b>01</b><span>Everyday kitchen essentials</span></div><i/><div><b>02</b><span>Rooted in Indian food culture</span></div><i/><div><b>03</b><span>Quality at the heart of every choice</span></div></section>

    <section className="shop-section" id="shop">
      <div className="shop-heading"><div><div className="eyebrow">EXPLORE OUR COLLECTION</div><h2>Stock your pantry<br/><i>with the good stuff.</i></h2></div><p>Find your everyday favourites, thoughtfully brought together for the meals you love to make.</p></div>
      <div className="shop-toolbar"><div className="category-tabs">{categories.map(c=><button key={c} className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products"/></label></div>
      <div className="product-grid">{visible.map(p=><article className="product-card" key={p.id}><div className="product-image"><span className="product-tag">{p.tag}</span><Pack product={p}/><button className="quick-add" onClick={()=>changeQty(p.id,1)}>＋ Add to bag</button></div><div className="product-meta"><div><small>{p.category} · {p.size}</small><h3>{p.name}</h3><p>{p.note}</p></div><strong>{money(p.price)}</strong></div><div className="card-bottom"><span>Illustrative preview price</span>{cart[p.id] ? <div className="mini-qty"><button onClick={()=>changeQty(p.id,-1)}>−</button><b>{cart[p.id]}</b><button onClick={()=>changeQty(p.id,1)}>＋</button></div> : <button onClick={()=>changeQty(p.id,1)}>Add +</button>}</div></article>)}</div>
      {visible.length===0 && <div className="empty">No products found. Try another search or category.</div>}
      <p className="preview-note">Preview catalogue: product range, pack sizes and prices are illustrative and must be confirmed by the business before launch.</p>
    </section>

    <section className="editorial" id="about"><div className="editorial-art"><div className="editorial-circle"><span>ANNAPURNA</span><b>Good food<br/>brings us<br/><i>together.</i></b><small>BHARATIYA COMMODITIES</small></div><span className="editorial-leaf">✳</span></div><div className="editorial-copy"><div className="eyebrow">A PLACE AT EVERY TABLE</div><h2>For the recipes<br/>we grew up with<br/><i>and the ones to come.</i></h2><p>From the first cup of tea to a family meal, the right ingredients make all the difference. Annapurna brings everyday pantry essentials together in one welcoming place.</p><a href="#shop" className="under-link">Discover the collection ↗</a></div></section>

    <section className="promise" id="promise"><div className="eyebrow">THE ANNAPURNA PROMISE</div><h2>Simple ingredients.<br/><i>Thoughtful choices.</i></h2><div className="promise-grid"><div><span>✳</span><h3>Made for everyday</h3><p>Familiar essentials for the meals and moments that matter.</p></div><div><span>◈</span><h3>Quality comes first</h3><p>A commitment to making considered choices across our range.</p></div><div><span>⌂</span><h3>Rooted in tradition</h3><p>Inspired by the ingredients at the heart of Indian cooking.</p></div></div></section>

    <section className="contact" id="contact"><div className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</div><h2>Let’s make room<br/>for <i>good things.</i></h2><p>For product enquiries, bulk orders or business conversations, get in touch with our team.</p><a className="btn btn-light" href="mailto:">Contact Annapurna ↗</a><small>JAIPUR · RAJASTHAN · INDIA</small></section>
    <footer><a className="logo" href="#home"><span className="logo-seal">A</span><span><b>ANNAPURNA</b><small>BHARATIYA COMMODITIES</small></span></a><span>© 2026 Annapurna Bharatiya Commodities · Website preview</span><a href="#home">Back to top ↑</a></footer>

    {cartOpen && <div className="drawer-backdrop" onClick={()=>setCartOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><small>YOUR SELECTION</small><h2>Shopping bag <span>({count})</span></h2></div><button onClick={()=>setCartOpen(false)}>×</button></div>
      {cartItems.length===0 ? <div className="cart-empty"><span>✳</span><h3>Your bag is waiting.</h3><p>Add a few pantry favourites to get started.</p><button className="btn btn-dark" onClick={()=>setCartOpen(false)}>Explore products</button></div> : <>
      <div className="cart-lines">{cartItems.map(p=><div className="cart-line" key={p.id}><div className={`cart-thumb ${p.tone}`}>{p.initials.slice(0,3)}</div><div className="cart-line-info"><b>{p.name}</b><small>{p.size} · {money(p.price)}</small><div className="qty"><button onClick={()=>changeQty(p.id,-1)}>−</button><span>{p.qty}</span><button onClick={()=>changeQty(p.id,1)}>＋</button></div></div><strong>{money(p.price*p.qty)}</strong></div>)}</div>
      <div className="cart-total"><span>Estimated subtotal</span><b>{money(total)}</b></div><p className="cart-disclaimer">Delivery charges and final pricing will be confirmed by the Annapurna team.</p>
      <form className="order-form" onSubmit={prepareOrder}><h3>Request your order</h3><input required placeholder="Your name" value={customer.name} onChange={e=>setCustomer({...customer,name:e.target.value})}/><input required type="tel" placeholder="Phone number" value={customer.phone} onChange={e=>setCustomer({...customer,phone:e.target.value})}/><textarea required placeholder="Delivery address" value={customer.address} onChange={e=>setCustomer({...customer,address:e.target.value})}/><button className="btn btn-dark" type="submit">Continue with order enquiry ↗</button><small>This preview prepares an email order enquiry. Online payment and live order processing are not connected yet.</small>{orderReady&&<p className="order-success">Your email app should open with your order details.</p>}</form></>}
    </aside></div>}
  </main>;
}
