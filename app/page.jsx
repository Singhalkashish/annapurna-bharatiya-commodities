"use client";

import { useState } from "react";

const products = [
  { name: "Whole Wheat Atta", type: "Aata & Flour", detail: "Everyday kitchen staple", price: "Sample listing", tone: "wheat", mark: "आटा" },
  { name: "Groundnut Oil", type: "Cooking Oils", detail: "A pantry essential", price: "Sample listing", tone: "oil", mark: "तेल" },
  { name: "Turmeric Powder", type: "Spices & Masala", detail: "A classic Indian spice", price: "Sample listing", tone: "spice", mark: "हल्दी" },
  { name: "Red Chilli Powder", type: "Spices & Masala", detail: "For everyday cooking", price: "Sample listing", tone: "chilli", mark: "मिर्च" }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function sendFeedback(e) {
    e.preventDefault();
    const subject = encodeURIComponent("Website preview feedback — Annapurna Bharatiya Commodities");
    const body = encodeURIComponent(feedback);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <main>
      <div className="announcement">A first look at the Annapurna Bharatiya Commodities website concept</div>
      <header className="header">
        <a className="brand" href="#home" aria-label="Annapurna home">
          <span className="brand-mark">अ</span>
          <span><b>ANNAPURNA</b><small>BHARATIYA COMMODITIES</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#quality" onClick={() => setMenuOpen(false)}>Our Promise</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <a className="nav-cta" href="#shop">Explore products <span>↗</span></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span></span> ROOTED IN EVERYDAY INDIAN KITCHENS</p>
          <h1>Good food begins<br/>with <em>good essentials.</em></h1>
          <p className="hero-intro">A thoughtful selection of everyday kitchen staples — from aata and cooking oils to the spices that bring every meal to life.</p>
          <div className="hero-actions">
            <a className="button dark" href="#shop">Explore our range <span>↗</span></a>
            <a className="text-link" href="#story">Discover our story</a>
          </div>
          <div className="hero-note"><span className="note-icon">✳</span><span>AN EVERYDAY PANTRY, MADE SIMPLE</span></div>
        </div>
        <div className="hero-art" aria-label="Illustration of Indian pantry essentials">
          <div className="sun"></div>
          <div className="art-label">FROM OUR<br/>PANTRY TO YOURS</div>
          <div className="jar jar-one"><span>अन्नपूर्णा</span><b>आटा</b></div>
          <div className="jar jar-two"><span>अन्नपूर्णा</span><b>तेल</b></div>
          <div className="jar jar-three"><span>अन्नपूर्णा</span><b>मसाला</b></div>
          <div className="grain grain-one">✳</div><div className="grain grain-two">✳</div>
          <div className="art-caption">THE EVERYDAY GOODNESS COLLECTION</div>
        </div>
      </section>

      <section className="trust-strip">
        <div><span>01</span> Everyday essentials</div><i></i>
        <div><span>02</span> Familiar Indian flavours</div><i></i>
        <div><span>03</span> Quality-led selection</div>
      </section>

      <section className="section categories" id="shop">
        <div className="section-heading">
          <div><p className="eyebrow">EXPLORE THE PANTRY</p><h2>Made for the heart<br/>of your <em>kitchen.</em></h2></div>
          <p className="section-aside">The ingredients behind everyday meals, family recipes and little moments around the table.</p>
        </div>
        <div className="category-grid">
          <a className="category-card cat-flour" href="#products"><div className="category-visual flour-visual"><span className="visual-bowl">◒</span><span className="visual-grain">✳ ✳ ✳</span></div><div className="category-meta"><div><small>01 / THE DAILY STAPLE</small><h3>Aata & Flour</h3></div><span className="round-arrow">↗</span></div></a>
          <a className="category-card cat-oil" href="#products"><div className="category-visual oil-visual"><span className="oil-bottle">A</span><span className="oil-drop">●</span></div><div className="category-meta"><div><small>02 / THE KITCHEN CLASSIC</small><h3>Cooking Oils</h3></div><span className="round-arrow">↗</span></div></a>
          <a className="category-card cat-spice" href="#products"><div className="category-visual spice-visual"><span className="spice-bowl">✳</span><span className="spice-powder"></span></div><div className="category-meta"><div><small>03 / THE FLAVOUR MAKER</small><h3>Spices & Masala</h3></div><span className="round-arrow">↗</span></div></a>
        </div>
      </section>

      <section className="feature-band" id="quality">
        <div className="feature-art"><div className="feature-seal">अन्नपूर्णा<br/><small>BHARATIYA</small></div><span className="feature-leaf">✳</span></div>
        <div className="feature-copy"><p className="eyebrow">THE ANNAPURNA APPROACH</p><h2>Everyday ingredients.<br/><em>Thoughtfully chosen.</em></h2><p>We believe the simplest ingredients deserve care and attention. Our aim is to make familiar kitchen essentials easy to discover and bring home.</p><a href="#story" className="text-link">A little about us <span>↗</span></a></div>
      </section>

      <section className="section products" id="products">
        <div className="section-heading product-heading"><div><p className="eyebrow">A FIRST LOOK AT THE RANGE</p><h2>Pantry <em>favourites.</em></h2></div><span className="draft-pill">SAMPLE PRODUCTS — TO BE CONFIRMED</span></div>
        <div className="product-grid">{products.map((p, i) => <article className="product-card" key={p.name}><div className={`product-art ${p.tone}`}><span className="pack-brand">ANNAPURNA</span><b>{p.mark}</b><small>{p.type}</small></div><div className="product-info"><div><small>{p.type}</small><h3>{p.name}</h3><p>{p.detail}</p></div><span className="sample-price">{p.price}</span></div></article>)}</div>
        <p className="disclaimer">Product names, packaging visuals and descriptions are placeholders for design review. Final catalogue, pack sizes and prices will be supplied and approved by the business.</p>
      </section>

      <section className="story" id="story"><div className="story-number">A / B / C</div><div><p className="eyebrow">OUR STORY — CONTENT TO BE PROVIDED</p><h2>A brand shaped around<br/><em>the Indian kitchen.</em></h2></div><p className="story-text">This space can tell the story of the business, its milling and sourcing practices, product quality, and the people behind the brand. We will use verified details provided by the client.</p></section>

      <section className="contact" id="contact"><p className="eyebrow">LET'S CONNECT</p><h2>Something good<br/>starts in the <em>kitchen.</em></h2><p>Interested in our products or business enquiries? Get in touch with the Annapurna team.</p><a className="button cream" href="mailto:">Contact the team <span>↗</span></a><small className="contact-location">JAIPUR, RAJASTHAN · INDIA</small></section>
      <footer><a className="brand footer-brand" href="#home"><span className="brand-mark">अ</span><span><b>ANNAPURNA</b><small>BHARATIYA COMMODITIES</small></span></a><span>Website concept preview · Content subject to client approval</span><a href="#home">Back to top ↑</a></footer>

      <button className="feedback-fab" onClick={() => {setFeedbackOpen(!feedbackOpen); setSubmitted(false);}}>✎ <span>Share feedback</span></button>
      {feedbackOpen && <div className="feedback-panel"><button className="close" onClick={() => setFeedbackOpen(false)}>×</button><p className="eyebrow">CLIENT REVIEW</p><h3>What should we refine?</h3><p>Share edits, missing sections, product details or anything you would like changed.</p><form onSubmit={sendFeedback}><textarea required value={feedback} onChange={e => setFeedback(e.target.value)} placeholder="Write your feedback here…"/><button className="button dark" type="submit">Prepare feedback email ↗</button></form>{submitted && <small>Your email app should open with the feedback. Add the project contact's email address before sending.</small>}</div>}
    </main>
  );
}
