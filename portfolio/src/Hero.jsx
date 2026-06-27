import React, { useState, useEffect } from "react";
import Lenis from "lenis";

const Hero = () => {
  const [email, setEmail] = useState("");

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  

  const cottonShirts = [
    { src: "img8.webp", name: "Athleisure T-shirt", price: "$75.00 USD" },
    { src: "img9.webp", name: "Gallery T-shirt", price: "$75.00 USD" },
    { src: "img10.webp", name: "Harvest T-shirt", price: "$75.00 USD" },
    { src: "img11.webp", name: "Radius T-shirt", price: "$75.00 USD" },
  ];

  const perfShirts = [
    { src: "img12.webp" },
    { src: "img13.webp" },
    { src: "img14.webp" },
    { src: "img15.webp" },
  ];

  const info = [
    { src: "img17.webp", title: "Shipping & returns", desc: "Review our shipping & returns information" },
    { src: "img18.webp", title: "Contact", desc: "Email our team for all inquiries" },
    { src: "img19.webp", title: "Lookbook", desc: "Explore the Spring-Summer 26 Lookbook" },
    { src: "img20.webp", title: "Press", desc: "Discover our selected features and mentions" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Inter', sans-serif; background: #fff; color: #111; }

        /* ── NAVBAR ── */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 18px 28px;
          background: rgba(255,255,255,0.94);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(0,0,0,0.07);
        }
        .nav-logo { font-size: 13px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; }
        .nav-links { display: flex; gap: 28px; list-style: none; }
        .nav-links a { font-size: 11px; font-weight: 400; letter-spacing: 0.1em; text-decoration: none; color: #111; text-transform: uppercase; }
        .nav-links a:hover { text-decoration: underline; }
        .nav-hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; border: none; background: none; padding: 4px; }
        .nav-hamburger span { display: block; width: 22px; height: 1px; background: #111; }

        /* ── HERO ── */
        .hero-wrap { position: relative; width: 100%; height: 100vh; overflow: hidden; }
        .hero-wrap > img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .hero-caption {
          position: absolute; bottom: 40px; right: 32px;
          max-width: 420px; color: #fff;
          font-size: 14px; line-height: 1.6; font-weight: 300;
        }
        .hero-title-block {
          position: absolute; bottom: 32px; left: 28px;
          color: #fff; display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap;
        }
        .hero-title { font-size: clamp(26px, 4.5vw, 54px); font-weight: 300; letter-spacing: -0.01em; line-height: 1; }
        .hero-year { font-size: clamp(13px, 1.8vw, 20px); font-weight: 300; }
        .hero-shop {
          font-size: 11px; letter-spacing: 0.12em;
          text-decoration: underline; color: #fff; text-transform: uppercase; margin-left: 14px;
        }

        /* ── VIDEO ── */
        .vid-full { width: 100%; height: 80vh; overflow: hidden; }
        .vid-full video { width: 100%; height: 100%; object-fit: cover; display: block; }

        /* ── IMAGE GRID ── */
        .grid-row { display: grid; gap: 5px; padding: 5px; padding-bottom: 0; }
        .grid-3-left  { grid-template-columns: 1.65fr 1fr 1fr; }
        .grid-3-right { grid-template-columns: 1fr 1fr 1.65fr; }

        .cell {
          position: relative; overflow: hidden; background: #EAEAEC;
        }
        .cell img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          transition: transform 0.5s ease;
        }
        .cell:hover img { transform: scale(1.03); }
        .cell-tall  { min-height: 520px; }
        .cell-short { min-height: 310px; }

        /* ── CARD OVERLAY ── */
        .cell-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.18) 50%, transparent 100%);
          display: flex; flex-direction: column; justify-content: flex-end;
          padding: 28px;
          pointer-events: none;
        }
        .cell-overlay-inner { pointer-events: auto; }
        .overlay-eyebrow {
          font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase;
          color: rgba(255,255,255,0.7); margin-bottom: 8px;
        }
        .overlay-title {
          font-size: clamp(20px, 2.4vw, 30px); font-weight: 300;
          color: #fff; letter-spacing: -0.01em; line-height: 1.1; margin-bottom: 12px;
        }
        .overlay-body {
          font-size: 12px; font-weight: 300; color: rgba(255,255,255,0.85);
          line-height: 1.6; max-width: 340px; margin-bottom: 16px;
        }
        .overlay-link {
          font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase;
          text-decoration: underline; color: #fff;
        }
        .overlay-link:hover { opacity: 0.75; }

        /* ── PRODUCT SECTIONS ── */
        .product-section { padding: 60px 20px 0; }
        .product-header {
          display: flex; justify-content: space-between; align-items: baseline;
          margin-bottom: 18px;
          padding-bottom: 14px; border-bottom: 1px solid #e8e8e8;
        }
        .product-header h2 { font-size: 11px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; }
        .product-header a { font-size: 11px; letter-spacing: 0.1em; text-decoration: underline; text-transform: uppercase; color: #111; }
        .product-grid { display: grid; gap: 5px; }
        .product-grid-4 { grid-template-columns: repeat(4, 1fr); }
        .product-img-wrap { background: #EAEAEC; overflow: hidden; aspect-ratio: 3 / 4; }
        .product-img-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.45s ease; }
        .product-img-wrap:hover img { transform: scale(1.04); }
        .product-card-meta { padding-top: 10px; }
        .product-card-meta h3 { font-size: 12px; font-weight: 400; }
        .product-card-meta p { font-size: 12px; color: #666; margin-top: 3px; }

        /* ── SPLIT MEDIA ── */
        .split-media { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; margin-top: 60px; height: 82vh; }
        .split-media > div { overflow: hidden; }
        .split-media img,
        .split-media video { width: 100%; height: 100%; object-fit: cover; display: block; }

        /* ── INFO GRID ── */
        .info-section { padding: 60px 20px 0; }
        .info-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
        .info-card-head {
          font-size: 11px; font-weight: 500; letter-spacing: 0.1em;
          text-transform: uppercase; margin-bottom: 14px; color: #111;
        }
        .info-img { height: 480px; background: #EAEAEC; overflow: hidden; }
        .info-img img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.45s ease; }
        .info-img:hover img { transform: scale(1.03); }
        .info-card-desc { font-size: 12px; margin-top: 12px; color: #444; line-height: 1.55; }

        /* ── FOOTER ── */
        .footer { margin-top: 80px; padding: 44px 20px 32px; border-top: 1px solid #dedede; }
        .footer-grid { display: grid; grid-template-columns: 1fr 1fr 1fr 1.6fr; gap: 40px; }
        .footer-col-head { font-size: 10px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 16px; color: #999; }
        .footer-col ul { list-style: none; }
        .footer-col ul li { margin-bottom: 11px; }
        .footer-col ul li a { font-size: 12px; text-decoration: none; color: #111; }
        .footer-col ul li a:hover { text-decoration: underline; }
        .newsletter-label { font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: #999; margin-bottom: 16px; display: block; }
        .newsletter-input {
          width: 100%; border: none; border-bottom: 1px solid #bbb; outline: none;
          font-family: 'Inter', sans-serif; font-size: 12px;
          padding: 10px 0; background: transparent; color: #111;
          transition: border-color 0.2s;
        }
        .newsletter-input:focus { border-color: #111; }
        .newsletter-input::placeholder { color: #bbb; }
        .footer-bottom {
          display: flex; justify-content: space-between; align-items: center;
          margin-top: 44px; padding-top: 20px; border-top: 1px solid #ebebeb;
        }
        .footer-copy { font-size: 11px; color: #999; }
        .footer-right { display: flex; gap: 32px; align-items: center; }
        .footer-credits { font-size: 11px; color: #999; letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer; }
        .footer-credits:hover { color: #111; }
        .footer-selects { display: flex; gap: 24px; }
        .sel-group label { display: block; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: #999; margin-bottom: 5px; }
        .sel-group select { font-size: 11px; border: none; border-bottom: 1px solid #ccc; background: transparent; outline: none; padding: 4px 0; color: #111; cursor: pointer; }

        /* ── RESPONSIVE: TABLET ── */
        @media (max-width: 960px) {
          .nav-links { display: none; }
          .nav-hamburger { display: flex; }
          .grid-3-left, .grid-3-right { grid-template-columns: 1fr 1fr; }
          .cell-tall { min-height: 380px; }
          .cell-short { min-height: 240px; }
          .product-grid-4 { grid-template-columns: repeat(2, 1fr); }
          .info-grid { grid-template-columns: repeat(2, 1fr); }
          .info-img { height: 380px; }
          .footer-grid { grid-template-columns: 1fr 1fr; }
          .split-media { height: 54vh; }
        }

        /* ── RESPONSIVE: MOBILE ── */
        @media (max-width: 600px) {
          .nav { padding: 14px 16px; }
          .hero-caption { display: none; }
          .hero-title-block { left: 16px; bottom: 20px; }
          .hero-shop { margin-left: 0; margin-top: 6px; }

          .grid-3-left { grid-template-columns: 1fr; }
          .grid-3-right { grid-template-columns: 1fr; }
          /* On mobile show only the featured tall cell, hide the small pair */
          .grid-3-left .cell:not(:first-child) { display: none; }
          .grid-3-right .cell:not(:last-child) { display: none; }
          .cell-tall { min-height: 70vw; }

          .overlay-body { display: none; }
          .overlay-title { font-size: 22px; }

          .product-section { padding: 44px 16px 0; }
          .info-section { padding: 44px 16px 0; }
          .info-grid { grid-template-columns: 1fr; }
          .info-img { height: 72vw; }

          .split-media { grid-template-columns: 1fr; height: auto; }
          .split-media > div { height: 56vw; }

          .footer { padding: 36px 16px 28px; }
          .footer-grid { grid-template-columns: 1fr 1fr; gap: 28px; }
          .footer-bottom { flex-direction: column; align-items: flex-start; gap: 18px; }
          .footer-right { flex-direction: column; align-items: flex-start; gap: 14px; }
        }
      `}</style>

      {/* ── NAV ── */}
      <nav className="nav">
        <span className="nav-logo">Balmoral Running</span>
        <ul className="nav-links">
          {["Shop", "Collections", "Lookbook", "About", "Press"].map((l) => (
            <li key={l}><a href="#">{l}</a></li>
          ))}
        </ul>
        <a href="#" style={{ fontSize: 11, letterSpacing: "0.1em", textDecoration: "none", color: "#111", textTransform: "uppercase" }}>
          Cart (0)
        </a>
        <button className="nav-hamburger" aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      <div style={{ paddingTop: 57 }}>

        {/* ── HERO ── */}
        <div className="hero-wrap">
          <img src="img1.jpg" alt="Spring Summer 26" />
          <div className="hero-caption">
            A collection shaped at the intersection of Montreal's grit and technical innovation. Our latest range reimagines warm-weather running through lightweight construction, breathable performance, and considered design built for heat and movement.
          </div>
          <div className="hero-title-block">
            <h1 className="hero-title">SPRING–SUMMER</h1>
            <span className="hero-year">26</span>
            <a href="#" className="hero-shop">Shop Now</a>
          </div>
        </div>

        {/* ── VIDEO 1 ── */}
        <div className="vid-full">
          <video src="vid1.mp4" autoPlay loop muted playsInline />
        </div>

        {/* ── IMAGE GRID ROW 1 ── */}
        <div className="grid-row grid-3-left" style={{ marginTop: 5 }}>

          {/* Featured card with overlay */}
          <div className="cell cell-tall">
            <img src="img2.webp" alt="Headwear" />
            <div className="cell-overlay">
              <div className="cell-overlay-inner">
                <p className="overlay-eyebrow">SS26 Collection</p>
                <h2 className="overlay-title">Headwear</h2>
                <p className="overlay-body">
                  For Spring–Summer 2026, Balmoral presents headwear designed for warm weather movement — lightweight, breathable, and precise in construction. Each piece is shaped by performance needs and daily use.
                </p>
                <a href="#" className="overlay-link">Shop Headwear</a>
              </div>
            </div>
          </div>

          <div className=""><img src="img3.webp" className="bg-[#EAEAEC]" alt="" /></div>
          <div className=""><img src="img4.webp" className="bg-[#EAEAEC]" alt="" /></div>
        </div>

        {/* ── IMAGE GRID ROW 2 ── */}
        <div className="grid-row grid-3-right" style={{ paddingTop: 5 }}>
          <div className=""><img src="img6.webp" className="bg-[#EAEAEC]" alt="" /></div>
          <div className=" "><img src="img5.webp" className="bg-[#EAEAEC]" alt="" /></div>

          {/* Featured card with overlay */}
          <div className="cell cell-tall">
            <img src="img7.jpg" alt="The Oakwood Collection" />
            <div className="cell-overlay">
              <div className="cell-overlay-inner">
                <p className="overlay-eyebrow">Race Day</p>
                <h2 className="overlay-title">The Oakwood Collection</h2>
                <p className="overlay-body">
                  Lightweight, focused, and built to move — each piece is refined for speed and clarity when it matters most. Designed to perform from first mile to finish line.
                </p>
                <a href="#" className="overlay-link">Discover</a>
              </div>
            </div>
          </div>
        </div>

        {/* ── COTTON T-SHIRTS ── */}
        <div className="product-section">
          <div className="product-header">
            <h2>Cotton T-shirts</h2>
            <a href="#">Shop</a>
          </div>
          <div className="product-grid product-grid-4">
            {cottonShirts.map((s, i) => (
              <div key={i}>
                <div className="product-img-wrap">
                  <img src={s.src} alt={s.name} />
                </div>
                <div className="product-card-meta">
                  <h3>{s.name}</h3>
                  <p>{s.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── PERFORMANCE T-SHIRTS ── */}
        <div className="product-section">
          <div className="product-header">
            <h2>Performance T-shirts</h2>
            <a href="#">Shop</a>
          </div>
          <div className="product-grid product-grid-4">
            {perfShirts.map((s, i) => (
              <div key={i}>
                <div className="product-img-wrap">
                  <img src={s.src} alt="Performance shirt" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── SPLIT MEDIA ── */}
        <div className="split-media">
          <div><img src="img16.webp" alt="" /></div>
          <div><video src="vid2.mp4" autoPlay loop muted playsInline /></div>
        </div>

        {/* ── INFO CARDS ── */}
        <div className="info-section">
          <div className="info-grid">
            {info.map((item, i) => (
              <div key={i}>
                <p className="info-card-head">{item.title}</p>
                <div className="info-img"><img src={item.src} alt={item.title} /></div>
                <p className="info-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── FOOTER ── */}
        <footer className="footer">
          <div className="footer-grid">
            <div className="footer-col">
              <p className="footer-col-head">Support</p>
              <ul>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">FAQs</a></li>
                <li><a href="#">Instagram</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <p className="footer-col-head">Orders</p>
              <ul>
                <li><a href="#">Shipping & Returns</a></li>
                <li><a href="#">Start a Return</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <p className="footer-col-head">Company</p>
              <ul>
                <li><a href="#">Press</a></li>
                <li><a href="#">Terms & Policies</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <span className="newsletter-label">Subscribe to our Newsletter</span>
              <input
                className="newsletter-input"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copy">© 2026 Balmoral Running</p>
            <div className="footer-right">
              <span className="footer-credits">Credits</span>
              <div className="footer-selects">
                <div className="sel-group">
                  <label>Language</label>
                  <select><option>English</option><option>Français</option></select>
                </div>
                <div className="sel-group">
                  <label>Country</label>
                  <select><option>India</option><option>Canada</option><option>USA</option></select>
                </div>
              </div>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
};

export default Hero;