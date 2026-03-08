import { useState, useEffect, useRef, useCallback } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

/* ─────────────────────────────────────────────
   GLOBAL STYLES injected via <style> tag
───────────────────────────────────────────── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=DM+Sans:wght@300;400;500;600&family=Bebas+Neue&display=swap');

    :root {
      --gold: #C9A84C;
      --gold-light: #E8C870;
      --gold-pale: #F5E6C0;
      --cream: #FAF6EE;
      --charcoal: #1A1A1A;
      --deep: #0D0D0D;
      --slate: #2C2C2C;
      --steel: #4A4A4A;
      --muted: #8A8A8A;
      --border: rgba(201,168,76,0.25);
      --glass: rgba(255,255,255,0.06);
      --glass-border: rgba(201,168,76,0.15);
      --shadow-gold: 0 0 40px rgba(201,168,76,0.15);
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    html { scroll-behavior: smooth; }

    body {
      font-family: 'DM Sans', sans-serif;
      background: var(--charcoal);
      color: var(--cream);
      overflow-x: hidden;
    }

    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--deep); }
    ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 3px; }

    .font-display { font-family: 'Playfair Display', serif; }
    .font-bebas { font-family: 'Bebas Neue', sans-serif; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(32px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes slideRight {
      from { opacity: 0; transform: translateX(-40px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes scaleIn {
      from { opacity: 0; transform: scale(0.88); }
      to   { opacity: 1; transform: scale(1); }
    }
    @keyframes shimmer {
      0%   { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50%       { transform: translateY(-12px); }
    }
    @keyframes pulse-gold {
      0%, 100% { box-shadow: 0 0 0 0 rgba(201,168,76,0.4); }
      50%       { box-shadow: 0 0 0 16px rgba(201,168,76,0); }
    }
    @keyframes spin-slow {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    @keyframes marquee {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }
    @keyframes typewriter {
      from { width: 0; }
      to   { width: 100%; }
    }
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50%       { opacity: 0; }
    }
    @keyframes gradientShift {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    .animate-fade-up    { animation: fadeUp 0.7s ease forwards; }
    .animate-fade-in    { animation: fadeIn 0.6s ease forwards; }
    .animate-slide-right { animation: slideRight 0.7s ease forwards; }
    .animate-scale-in   { animation: scaleIn 0.5s ease forwards; }
    .animate-float      { animation: float 4s ease-in-out infinite; }
    .animate-pulse-gold { animation: pulse-gold 2s infinite; }
    .animate-marquee    { animation: marquee 28s linear infinite; }
    .animate-gradient   { animation: gradientShift 6s ease infinite; background-size: 200% 200%; }

    .delay-100 { animation-delay: 0.1s; }
    .delay-200 { animation-delay: 0.2s; }
    .delay-300 { animation-delay: 0.3s; }
    .delay-400 { animation-delay: 0.4s; }
    .delay-500 { animation-delay: 0.5s; }
    .delay-600 { animation-delay: 0.6s; }

    .glass-card {
      background: var(--glass);
      border: 1px solid var(--glass-border);
      backdrop-filter: blur(12px);
    }

    .gold-gradient {
      background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 50%, var(--gold) 100%);
    }

    .gold-text {
      background: linear-gradient(135deg, var(--gold), var(--gold-light), var(--gold));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .btn-gold {
      background: linear-gradient(135deg, var(--gold), var(--gold-light));
      color: var(--deep);
      border: none;
      cursor: pointer;
      font-family: 'DM Sans', sans-serif;
      font-weight: 600;
      letter-spacing: 0.05em;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }
    .btn-gold::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, var(--gold-light), var(--gold));
      opacity: 0;
      transition: opacity 0.3s;
    }
    .btn-gold:hover::after { opacity: 1; }
    .btn-gold:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(201,168,76,0.45); }

    .btn-outline {
      background: transparent;
      border: 1px solid var(--gold);
      color: var(--gold);
      cursor: pointer;
      font-family: 'DM Sans', sans-serif;
      font-weight: 500;
      transition: all 0.3s ease;
    }
    .btn-outline:hover {
      background: var(--gold);
      color: var(--deep);
      transform: translateY(-2px);
    }

    .product-card {
      background: linear-gradient(145deg, #222222, #1a1a1a);
      border: 1px solid rgba(201,168,76,0.12);
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      cursor: pointer;
      position: relative;
      overflow: hidden;
    }
    .product-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(201,168,76,0.05) 0%, transparent 60%);
      opacity: 0;
      transition: opacity 0.4s;
    }
    .product-card:hover {
      transform: translateY(-8px) scale(1.01);
      border-color: rgba(201,168,76,0.5);
      box-shadow: 0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,168,76,0.2), var(--shadow-gold);
    }
    .product-card:hover::before { opacity: 1; }

    .nav-link {
      color: var(--muted);
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 500;
      letter-spacing: 0.05em;
      transition: color 0.3s;
      cursor: pointer;
      position: relative;
    }
    .nav-link::after {
      content: '';
      position: absolute;
      bottom: -4px; left: 0;
      width: 0; height: 1px;
      background: var(--gold);
      transition: width 0.3s;
    }
    .nav-link:hover { color: var(--gold); }
    .nav-link:hover::after { width: 100%; }

    .section-divider {
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--gold), transparent);
      opacity: 0.3;
    }

    input, textarea, select {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(201,168,76,0.2);
      color: var(--cream);
      font-family: 'DM Sans', sans-serif;
      outline: none;
      transition: border-color 0.3s, box-shadow 0.3s;
    }
    input:focus, textarea:focus, select:focus {
      border-color: var(--gold);
      box-shadow: 0 0 0 3px rgba(201,168,76,0.1);
    }
    input::placeholder, textarea::placeholder { color: var(--muted); }

    .hero-bg {
      background: radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,168,76,0.12) 0%, transparent 70%),
                  radial-gradient(ellipse 40% 40% at 80% 80%, rgba(201,168,76,0.06) 0%, transparent 60%),
                  linear-gradient(180deg, #0D0D0D 0%, #1A1A1A 100%);
    }

    .review-card {
      background: linear-gradient(135deg, #1e1e1e, #181818);
      border: 1px solid rgba(201,168,76,0.1);
      transition: all 0.3s;
    }
    .review-card:hover {
      border-color: rgba(201,168,76,0.3);
      transform: translateY(-4px);
    }

    .stat-card {
      background: linear-gradient(135deg, rgba(201,168,76,0.08), rgba(201,168,76,0.02));
      border: 1px solid rgba(201,168,76,0.18);
      transition: all 0.3s;
    }
    .stat-card:hover {
      background: linear-gradient(135deg, rgba(201,168,76,0.15), rgba(201,168,76,0.05));
      transform: translateY(-4px);
    }

    .tag {
      background: rgba(201,168,76,0.12);
      border: 1px solid rgba(201,168,76,0.25);
      color: var(--gold-light);
      font-size: 0.7rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 3px 10px;
      border-radius: 20px;
    }

    .badge-new {
      background: linear-gradient(135deg, var(--gold), var(--gold-light));
      color: var(--deep);
      font-size: 0.65rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 2px 8px;
      border-radius: 4px;
    }

    .shimmer-text {
      background: linear-gradient(90deg, var(--gold) 0%, var(--gold-light) 40%, #fff8e7 50%, var(--gold-light) 60%, var(--gold) 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: shimmer 3s linear infinite;
    }

    .cursor-dot {
      width: 8px; height: 8px;
      background: var(--gold);
      border-radius: 50%;
      pointer-events: none;
      position: fixed;
      z-index: 9999;
      transition: transform 0.1s;
    }

    @media (max-width: 768px) {
      .hide-mobile { display: none !important; }
    }
    @media (min-width: 769px) {
      .show-mobile { display: none !important; }
    }
  `}</style>
);

/* ─────────── DATA ─────────── */
const PRODUCTS = [
  { id:1, name:"iPhone 16 Pro Max", brand:"Apple", category:"Smartphones", img:"https://images.unsplash.com/photo-1716487637579-08069dd12c93?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aXBob25lJTIwMTYlMjBwcm98ZW58MHx8MHx8fDA%3D", badge:"New", stars:5, reviews:248, desc:"Titanium design, A18 Pro chip, 48MP camera system" },
  { id:2, name:"Sony WH-1000XM5", brand:"Sony", category:"Audio", img:"https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&q=80", badge:"Hot", stars:5, reviews:185, desc:"Industry-leading noise cancellation, 30hr battery" },
  { id:3, name:"Apple Watch Ultra 2", brand:"Apple", category:"Wearables", img:"https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400&q=80", badge:"New", stars:5, reviews:127, desc:"Titanium case, dual-frequency GPS, 60hr battery" },
  { id:4, name:"Samsung Galaxy S25 Ultra", brand:"Samsung", category:"Smartphones", img:"https://images.unsplash.com/photo-1567581935884-3349723552ca?w=400&q=80", badge:"", stars:4, reviews:203, desc:"200MP camera, S Pen, Snapdragon 8 Elite" },
  { id:5, name:"MacBook Pro M4", brand:"Apple", category:"Laptops", img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80", badge:"New", stars:5, reviews:164, desc:"M4 Pro chip, Liquid Retina XDR, 22hr battery" },
  { id:6, name:"Sony PlayStation 5 Pro", brand:"Sony", category:"Gaming", img:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&q=80", badge:"Hot", stars:5, reviews:312, desc:"8K gaming, ray tracing, DualSense controller" },
  { id:7, name:"AirPods Pro 3", brand:"Apple", category:"Audio", img:"https://images.unsplash.com/photo-1739764574508-c62f2a48d27b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YWlycG9kcyUyMHBybyUyMDN8ZW58MHx8MHx8fDA%3D", badge:"New", stars:5, reviews:289, desc:"Adaptive Audio, H3 chip, 30hr total battery" },
  { id:8, name:"DJI Air 3S Drone", brand:"DJI", category:"Cameras", img:"https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=400&q=80", badge:"", stars:4, reviews:98, desc:"1-inch sensor, 4K/120fps, 46min flight time" },
  { id:9, name:"iPad Pro M4", brand:"Apple", category:"Tablets", img:"https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&q=80", badge:"New", stars:5, reviews:145, desc:"Ultra Retina XDR OLED, M4 chip, Apple Pencil Pro" },
  { id:10, name:"Bose QuietComfort Ultra", brand:"Bose", category:"Audio", img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80", badge:"", stars:4, reviews:176, desc:"Immersive Audio, CustomTune technology" },
  { id:11, name:"GoPro HERO13 Black", brand:"GoPro", category:"Cameras", img:"https://images.unsplash.com/photo-1658691693597-35ea25ac8f5c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Z29wcm8lMjBoZXJvJTIwMTMlMjBjYW1lcmF8ZW58MHx8MHx8fDA%3D", badge:"", stars:4, reviews:133, desc:"5.3K video, HyperSmooth 6.0, 70min battery" },
  { id:12, name:"Garmin Fenix 8", brand:"Garmin", category:"Wearables", img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", badge:"New", stars:5, reviews:89, desc:"AMOLED display, solar charging, 29-day battery" },
];

const CATEGORIES = ["All", "Smartphones", "Audio", "Wearables", "Laptops", "Gaming", "Cameras", "Tablets"];

const BRANDS = [
  { name:"Apple", logo:"🍎" },
  { name:"Samsung", logo:"📱" },
  { name:"Sony", logo:"🎧" },
  { name:"Bose", logo:"🔊" },
  { name:"DJI", logo:"🚁" },
  { name:"Garmin", logo:"⌚" },
  { name:"GoPro", logo:"📷" },
  { name:"Microsoft", logo:"💻" },
  { name:"LG", logo:"📺" },
  { name:"Philips", logo:"💡" },
];

const TESTIMONIALS = [
  { name:"James Thornton", role:"Tech Enthusiast", img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", text:"Absolutely elite service. Got my iPhone 16 Pro Max next day, perfectly packaged. Oviya Tech is my go-to for everything Apple.", stars:5, product:"iPhone 16 Pro Max" },
  { name:"Sophia Clarke", role:"Content Creator", img:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80", text:"The Sony WH-1000XM5 I ordered arrived in pristine condition. Their knowledge of tech products is unmatched in the UK.", stars:5, product:"Sony WH-1000XM5" },
  { name:"Marcus Webb", role:"Software Engineer", img:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80", text:"Professional, fast and reliable. My MacBook Pro arrived sealed and genuine. Will definitely order again!", stars:5, product:"MacBook Pro M4" },
  { name:"Priya Sharma", role:"Photographer", img:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80", text:"Bought a DJI drone and GoPro — both authentic, both perfect. Oviya Tech stocks only the best gear.", stars:5, product:"DJI Air 3S" },
  { name:"Daniel Foster", role:"Gamer", img:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80", text:"PS5 Pro arrived faster than expected. Incredible packaging and the team answered all my questions instantly.", stars:5, product:"PlayStation 5 Pro" },
  { name:"Emma Laurent", role:"Business Executive", img:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80", text:"Trusted Oviya Tech for our company's tech purchases. Always genuine, always on time. Highly recommend.", stars:5, product:"iPad Pro M4" },
];

const PEOPLE_IMAGES = [
  { img:"https://images.unsplash.com/photo-1521119989659-a83eee488004?w=500&q=80", name:"Alex", caption:"Just unboxed my new iPhone 16 Pro Max 🔥" },
  { img:"https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&q=80", name:"Mia", caption:"Sony headphones = pure bliss 🎧" },
  { img:"https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=500&q=80", name:"Lena", caption:"MacBook Pro M4 is insane ⚡" },
  { img:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&q=80", name:"Tom", caption:"Gaming with PS5 Pro hits different 🎮" },
];

const SALES_DATA = [
  { month:"Jan", Apple:65, Sony:40, Samsung:55 },
  { month:"Feb", Apple:72, Sony:48, Samsung:60 },
  { month:"Mar", Apple:80, Sony:55, Samsung:70 },
  { month:"Apr", Apple:68, Sony:62, Samsung:58 },
  { month:"May", Apple:90, Sony:70, Samsung:75 },
  { month:"Jun", Apple:95, Sony:78, Samsung:82 },
];

const SEARCH_TERMS = ["iPhone 16 Pro Max", "Sony Headphones", "MacBook Pro M4", "Apple Watch Ultra", "DJI Drone", "AirPods Pro", "Samsung Galaxy S25", "iPad Pro M4", "PS5 Pro", "Garmin Fenix 8"];

/* ─────────── TYPEWRITER SEARCH ─────────── */
const TypewriterSearch = () => {
  const [termIdx, setTermIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [value, setValue] = useState("");

  useEffect(() => {
    const current = SEARCH_TERMS[termIdx];
    let timeout;
    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else {
      setIsDeleting(false);
      setTermIdx((termIdx + 1) % SEARCH_TERMS.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, termIdx]);

  return (
    <div style={{ position:"relative", maxWidth:600, margin:"0 auto" }}>
      <div style={{
        display:"flex", alignItems:"center",
        background:"rgba(255,255,255,0.05)",
        border:"1px solid rgba(201,168,76,0.3)",
        borderRadius:50, overflow:"hidden",
        backdropFilter:"blur(12px)",
        boxShadow:"0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)"
      }}>
        <span style={{ paddingLeft:20, color:"#C9A84C", fontSize:18 }}>🔍</span>
        <input
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder={displayed + (displayed.length < SEARCH_TERMS[termIdx].length || isDeleting ? "|" : "")}
          style={{
            flex:1, padding:"14px 16px",
            background:"transparent", border:"none",
            fontSize:"0.95rem", color:"#FAF6EE",
            fontFamily:"'DM Sans', sans-serif"
          }}
        />
        <button className="btn-gold" style={{ margin:5, padding:"10px 24px", borderRadius:40, fontSize:"0.85rem", zIndex:1 }}>
          Search
        </button>
      </div>
    </div>
  );
};

/* ─────────── STAR RATING ─────────── */
const Stars = ({ count }) => (
  <span>{Array.from({length:5}, (_,i) => (
    <span key={i} style={{ color: i < count ? "#C9A84C" : "#444", fontSize:"0.85rem" }}>★</span>
  ))}</span>
);

/* ─────────── NAVBAR ─────────── */
const Navbar = ({ activeSection, setActiveSection, cartCount }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Home","Products","Brands","Reviews","About","Contact"];

  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:1000,
      padding: scrolled ? "12px 0" : "20px 0",
      background: scrolled ? "rgba(13,13,13,0.97)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(201,168,76,0.12)" : "none",
      transition:"all 0.4s ease"
    }}>
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        {/* Logo */}
        <div style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer" }} onClick={() => setActiveSection("Home")}>
          <div style={{
            width:38, height:38, borderRadius:10,
            background:"linear-gradient(135deg, #C9A84C, #E8C870)",
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:18, fontWeight:900, color:"#0D0D0D"
          }}>O</div>
          <div>
            <div style={{ fontFamily:"'Playfair Display', serif", fontSize:"1.1rem", fontWeight:700, color:"#FAF6EE", lineHeight:1 }}>Oviya</div>
            <div style={{ fontSize:"0.6rem", color:"#C9A84C", letterSpacing:"0.15em", textTransform:"uppercase" }}>Technology LTD</div>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hide-mobile" style={{ display:"flex", gap:32 }}>
          {links.map(l => (
            <span key={l} className="nav-link" onClick={() => setActiveSection(l)}
              style={{ color: activeSection === l ? "#C9A84C" : undefined }}>
              {l}
            </span>
          ))}
        </div>

        {/* Right */}
        <div style={{ display:"flex", alignItems:"center", gap:16 }}>
          <div style={{ position:"relative" }}>
            <span style={{ fontSize:22, cursor:"pointer" }} title="Cart">🛒</span>
            {cartCount > 0 && (
              <span style={{
                position:"absolute", top:-6, right:-6,
                background:"#C9A84C", color:"#0D0D0D",
                borderRadius:"50%", width:18, height:18,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:"0.65rem", fontWeight:700
              }}>{cartCount}</span>
            )}
          </div>
          <button
            className="btn-gold"
            onClick={() => setActiveSection("Contact")}
            style={{ padding:"9px 20px", borderRadius:40, fontSize:"0.8rem" }}
          >Contact Us</button>
          <span className="show-mobile" style={{ fontSize:22, cursor:"pointer" }} onClick={() => setMenuOpen(!menuOpen)}>☰</span>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background:"rgba(13,13,13,0.98)", padding:"20px 24px",
          borderTop:"1px solid rgba(201,168,76,0.15)"
        }}>
          {links.map(l => (
            <div key={l} style={{ padding:"12px 0", borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
              <span className="nav-link" onClick={() => { setActiveSection(l); setMenuOpen(false); }}>{l}</span>
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

/* ─────────── HERO ─────────── */
const Hero = ({ setActiveSection }) => (
  <section className="hero-bg" style={{ minHeight:"100vh", display:"flex", alignItems:"center", padding:"100px 24px 60px", position:"relative", overflow:"hidden" }}>
    {/* Decorative Circles */}
    <div style={{
      position:"absolute", top:"15%", right:"-5%", width:500, height:500,
      borderRadius:"50%", border:"1px solid rgba(201,168,76,0.08)",
      pointerEvents:"none"
    }}/>
    <div style={{
      position:"absolute", top:"20%", right:"0%", width:350, height:350,
      borderRadius:"50%", border:"1px solid rgba(201,168,76,0.05)",
      pointerEvents:"none"
    }}/>
    <div style={{
      position:"absolute", bottom:"-10%", left:"-5%", width:400, height:400,
      borderRadius:"50%", background:"radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)",
      pointerEvents:"none"
    }}/>

    <div style={{ maxWidth:1280, margin:"0 auto", width:"100%" }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center" }}
        className="grid-responsive">
        {/* Left */}
        <div>
          <div className="animate-fade-up" style={{ marginBottom:16 }}>
            <span className="tag">🇬🇧 Based in Croydon, London</span>
          </div>
          <h1 className="font-display animate-fade-up delay-100" style={{
            fontSize:"clamp(2.5rem, 6vw, 4.5rem)", lineHeight:1.1, marginBottom:24, fontWeight:900
          }}>
            Premium <span className="shimmer-text">Electronics</span><br/>
            For Every <span className="gold-text">Lifestyle</span>
          </h1>
          <p className="animate-fade-up delay-200" style={{
            color:"#9A9A9A", fontSize:"1.05rem", lineHeight:1.7, marginBottom:32, maxWidth:480
          }}>
            Discover the world's finest technology — from Apple to Sony, Samsung to DJI. 
            Authorised dealer of premium international electronics brands in the UK.
          </p>

          <div className="animate-fade-up delay-300" style={{ marginBottom:40 }}>
            <TypewriterSearch />
          </div>

          <div className="animate-fade-up delay-400" style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
            <button className="btn-gold" onClick={() => setActiveSection("Products")}
              style={{ padding:"14px 32px", borderRadius:50, fontSize:"0.95rem", display:"flex", alignItems:"center", gap:8 }}>
              <span>Shop Now</span> <span>→</span>
            </button>
            <button className="btn-outline" onClick={() => setActiveSection("Brands")}
              style={{ padding:"14px 32px", borderRadius:50, fontSize:"0.95rem" }}>
              View All Brands
            </button>
          </div>

          {/* Trust badges */}
          <div className="animate-fade-up delay-500" style={{ display:"flex", gap:24, marginTop:40, flexWrap:"wrap" }}>
            {[["✓","Genuine Products"],["✓","Fast UK Delivery"],["✓","Expert Support"]].map(([icon, label]) => (
              <div key={label} style={{ display:"flex", alignItems:"center", gap:6 }}>
                <span style={{ color:"#C9A84C", fontWeight:700 }}>{icon}</span>
                <span style={{ fontSize:"0.8rem", color:"#8A8A8A" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — People Grid */}
        <div className="animate-scale-in delay-200 hide-mobile" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, position:"relative" }}>
          {PEOPLE_IMAGES.map((p, i) => (
            <div key={i} style={{
              borderRadius:16, overflow:"hidden", position:"relative",
              aspectRatio: i===0 ? "3/4" : "1/1",
              gridRow: i===0 ? "1/3" : "auto",
              animation:`float ${4 + i*0.5}s ease-in-out infinite`,
              animationDelay:`${i*0.3}s`
            }}>
              <img src={p.img} alt={p.name}
                style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}/>
              <div style={{
                position:"absolute", bottom:0, left:0, right:0,
                background:"linear-gradient(transparent, rgba(0,0,0,0.8))",
                padding:"20px 12px 12px", fontSize:"0.72rem", color:"#FAF6EE"
              }}>
                <div style={{ fontWeight:600 }}>{p.name}</div>
                <div style={{ color:"#C9A84C", marginTop:2 }}>{p.caption}</div>
              </div>
            </div>
          ))}

          {/* Floating Stats */}
          <div className="glass-card animate-pulse-gold" style={{
            position:"absolute", bottom:-20, left:-20,
            borderRadius:16, padding:"16px 20px", minWidth:160
          }}>
            <div style={{ fontSize:"1.8rem", fontWeight:900, color:"#C9A84C" }}>12K+</div>
            <div style={{ fontSize:"0.75rem", color:"#8A8A8A" }}>Happy Customers</div>
          </div>
          <div className="glass-card" style={{
            position:"absolute", top:20, right:-20,
            borderRadius:12, padding:"12px 16px"
          }}>
            <div style={{ display:"flex", alignItems:"center", gap:6 }}>
              <span style={{ fontSize:"1.2rem" }}>⭐</span>
              <div>
                <div style={{ fontSize:"1.1rem", fontWeight:700, color:"#FAF6EE" }}>4.9</div>
                <div style={{ fontSize:"0.65rem", color:"#8A8A8A" }}>Avg Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Scrolling Brand Bar */}
    <div style={{
      position:"absolute", bottom:0, left:0, right:0,
      borderTop:"1px solid rgba(201,168,76,0.1)",
      background:"rgba(13,13,13,0.7)",
      padding:"16px 0", overflow:"hidden"
    }}>
      <div style={{ display:"flex", gap:0 }}>
        <div className="animate-marquee" style={{ display:"flex", gap:48, alignItems:"center", whiteSpace:"nowrap" }}>
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span key={i} style={{ display:"flex", alignItems:"center", gap:8, color:"#666", fontSize:"0.85rem", letterSpacing:"0.05em" }}>
              <span style={{ fontSize:"1.1rem" }}>{b.logo}</span>
              <span style={{ fontWeight:600, textTransform:"uppercase", letterSpacing:"0.1em" }}>{b.name}</span>
            </span>
          ))}
        </div>
      </div>
    </div>

    <style>{`
      @media (max-width: 768px) {
        .grid-responsive { grid-template-columns: 1fr !important; }
      }
    `}</style>
  </section>
);

/* ─────────── STATS ─────────── */
const Stats = () => {
  const stats = [
    { icon:"📦", value:"12,000+", label:"Products Sold", sub:"since 2019" },
    { icon:"🌍", value:"50+", label:"Global Brands", sub:"all categories" },
    { icon:"⭐", value:"4.9/5", label:"Customer Rating", sub:"12K+ reviews" },
    { icon:"🚀", value:"24h", label:"Express Delivery", sub:"across UK" },
    { icon:"🔒", value:"100%", label:"Genuine Products", sub:"authorised dealer" },
    { icon:"💬", value:"24/7", label:"Expert Support", sub:"+44 7777 664194" },
  ];

  return (
    <section style={{ padding:"80px 24px", background:"#111" }}>
      <div style={{ maxWidth:1280, margin:"0 auto" }}>
        <div style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fit, minmax(180px, 1fr))",
          gap:20
        }}>
          {stats.map((s, i) => (
            <div key={i} className="stat-card" style={{ borderRadius:16, padding:"28px 20px", textAlign:"center" }}>
              <div style={{ fontSize:"2rem", marginBottom:8 }}>{s.icon}</div>
              <div className="font-bebas" style={{ fontSize:"2.2rem", color:"#C9A84C", letterSpacing:"0.05em" }}>{s.value}</div>
              <div style={{ fontSize:"0.85rem", fontWeight:600, color:"#FAF6EE", marginTop:2 }}>{s.label}</div>
              <div style={{ fontSize:"0.72rem", color:"#666", marginTop:4 }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─────────── PRODUCTS ─────────── */
const Products = ({ setActiveSection, setContactProduct }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [page, setPage] = useState(1);
  const PER_PAGE = 8;

  const filtered = PRODUCTS
    .filter(p => activeCategory === "All" || p.category === activeCategory)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()))
    .sort((a,b) => sortBy === "rating" ? b.stars - a.stars : sortBy === "reviews" ? b.reviews - a.reviews : 0);

  const paginated = filtered.slice(0, page * PER_PAGE);

  return (
    <section id="Products" style={{ padding:"100px 24px", background:"linear-gradient(180deg, #111 0%, #1A1A1A 100%)" }}>
      <div style={{ maxWidth:1280, margin:"0 auto" }}>
        {/* Header */}
        <div style={{ textAlign:"center", marginBottom:60 }}>
          <span className="tag">Our Collection</span>
          <h2 className="font-display" style={{ fontSize:"clamp(2rem, 4vw, 3rem)", marginTop:16, fontWeight:900 }}>
            Premium <span className="gold-text">Electronics</span>
          </h2>
          <p style={{ color:"#8A8A8A", marginTop:12, fontSize:"1rem" }}>Handpicked from the world's most trusted technology brands</p>
        </div>

        {/* Filters */}
        <div style={{ display:"flex", flexWrap:"wrap", gap:12, marginBottom:32, alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => { setActiveCategory(c); setPage(1); }}
                style={{
                  padding:"8px 18px", borderRadius:40,
                  border:`1px solid ${activeCategory === c ? "#C9A84C" : "rgba(201,168,76,0.2)"}`,
                  background: activeCategory === c ? "rgba(201,168,76,0.15)" : "transparent",
                  color: activeCategory === c ? "#C9A84C" : "#8A8A8A",
                  cursor:"pointer", fontSize:"0.8rem", fontWeight:500,
                  transition:"all 0.2s", fontFamily:"'DM Sans', sans-serif"
                }}>
                {c}
              </button>
            ))}
          </div>

          <div style={{ display:"flex", gap:12, alignItems:"center" }}>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search products..."
              style={{ padding:"8px 16px", borderRadius:40, fontSize:"0.85rem", width:200 }}/>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              style={{ padding:"8px 16px", borderRadius:40, fontSize:"0.85rem", cursor:"pointer" }}>
              <option value="default">Default</option>
              <option value="rating">Top Rated</option>
              <option value="reviews">Most Reviews</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(260px, 1fr))", gap:24 }}>
          {paginated.map((p, i) => (
            <div key={p.id} className="product-card" style={{ borderRadius:20 }}>
              {/* Image */}
              <div style={{ position:"relative", overflow:"hidden", borderRadius:"20px 20px 0 0", height:220 }}>
                <img src={p.img} alt={p.name}
                  style={{ width:"100%", height:"100%", objectFit:"cover", display:"block",
                    transition:"transform 0.5s ease" }}
                  onMouseOver={e => e.target.style.transform = "scale(1.08)"}
                  onMouseOut={e => e.target.style.transform = "scale(1)"}
                />
                <div style={{
                  position:"absolute", top:12, left:12, right:12,
                  display:"flex", justifyContent:"space-between", alignItems:"flex-start"
                }}>
                  {p.badge && <span className="badge-new">{p.badge}</span>}
                  <span style={{ fontSize:"0.7rem", background:"rgba(0,0,0,0.6)", color:"#C9A84C",
                    padding:"3px 10px", borderRadius:20, marginLeft:"auto" }}>{p.brand}</span>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding:"20px" }}>
                <div style={{ fontSize:"0.72rem", color:"#666", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:6 }}>
                  {p.category}
                </div>
                <h3 style={{ fontSize:"1rem", fontWeight:700, color:"#FAF6EE", marginBottom:8, lineHeight:1.3 }}>{p.name}</h3>
                <p style={{ fontSize:"0.8rem", color:"#8A8A8A", lineHeight:1.5, marginBottom:14 }}>{p.desc}</p>

                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
                  <div>
                    <Stars count={p.stars}/>
                    <span style={{ fontSize:"0.72rem", color:"#666", marginLeft:6 }}>({p.reviews})</span>
                  </div>
                  <span style={{ fontSize:"0.72rem", color:"#4CAF50" }}>✓ In Stock</span>
                </div>

                <div style={{ display:"flex", gap:8 }}>
                  <button className="btn-gold" style={{ flex:1, padding:"10px", borderRadius:12, fontSize:"0.82rem" }}>
                    Add to Cart
                  </button>
                  <button className="btn-outline"
                    onClick={() => { setContactProduct(p.name); setActiveSection("Contact"); }}
                    style={{ padding:"10px 14px", borderRadius:12, fontSize:"0.82rem" }}>
                    Enquire
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        {paginated.length < filtered.length && (
          <div style={{ textAlign:"center", marginTop:48 }}>
            <button className="btn-outline" onClick={() => setPage(p => p + 1)}
              style={{ padding:"14px 40px", borderRadius:50, fontSize:"0.9rem" }}>
              Load More Products ({filtered.length - paginated.length} remaining)
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

/* ─────────── BRANDS ─────────── */
const Brands = () => (
  <section style={{ padding:"100px 24px", background:"#0D0D0D" }}>
    <div style={{ maxWidth:1280, margin:"0 auto" }}>
      <div style={{ textAlign:"center", marginBottom:60 }}>
        <span className="tag">Authorised Dealer</span>
        <h2 className="font-display" style={{ fontSize:"clamp(2rem,4vw,3rem)", marginTop:16, fontWeight:900 }}>
          International <span className="gold-text">Brands</span>
        </h2>
        <p style={{ color:"#8A8A8A", marginTop:12 }}>Stocking the finest electronics from around the globe</p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(140px, 1fr))", gap:16 }}>
        {BRANDS.map((b, i) => (
          <div key={i} className="glass-card" style={{
            borderRadius:16, padding:"28px 16px", textAlign:"center",
            transition:"all 0.3s", cursor:"pointer"
          }}
            onMouseOver={e => { e.currentTarget.style.borderColor="rgba(201,168,76,0.4)"; e.currentTarget.style.transform="translateY(-4px)"; }}
            onMouseOut={e => { e.currentTarget.style.borderColor="rgba(201,168,76,0.15)"; e.currentTarget.style.transform="translateY(0)"; }}
          >
            <div style={{ fontSize:"2.5rem", marginBottom:10 }}>{b.logo}</div>
            <div style={{ fontSize:"0.8rem", fontWeight:700, color:"#FAF6EE", letterSpacing:"0.08em", textTransform:"uppercase" }}>{b.name}</div>
          </div>
        ))}
      </div>

      {/* Sales Chart */}
      <div style={{ marginTop:80 }}>
        <h3 className="font-display" style={{ fontSize:"1.5rem", textAlign:"center", marginBottom:40 }}>
          Brand <span className="gold-text">Performance</span> 2024
        </h3>
        <div style={{
          background:"linear-gradient(135deg, #1A1A1A, #141414)",
          borderRadius:24, padding:"32px",
          border:"1px solid rgba(201,168,76,0.1)"
        }}>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={SALES_DATA}>
              <defs>
                <linearGradient id="apple" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C9A84C" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#C9A84C" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="sony" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#E8C870" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#E8C870" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="samsung" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#fff8e7" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#fff8e7" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/>
              <XAxis dataKey="month" stroke="#666" tick={{ fill:"#666", fontSize:12 }}/>
              <YAxis stroke="#666" tick={{ fill:"#666", fontSize:12 }}/>
              <Tooltip contentStyle={{ background:"#1A1A1A", border:"1px solid rgba(201,168,76,0.3)", borderRadius:12, color:"#FAF6EE" }}/>
              <Area type="monotone" dataKey="Apple" stroke="#C9A84C" strokeWidth={2} fill="url(#apple)"/>
              <Area type="monotone" dataKey="Sony"  stroke="#E8C870" strokeWidth={2} fill="url(#sony)"/>
              <Area type="monotone" dataKey="Samsung" stroke="#888" strokeWidth={2} fill="url(#samsung)"/>
            </AreaChart>
          </ResponsiveContainer>
          <div style={{ display:"flex", justifyContent:"center", gap:24, marginTop:16 }}>
            {[["#C9A84C","Apple"],["#E8C870","Sony"],["#888","Samsung"]].map(([c,l]) => (
              <div key={l} style={{ display:"flex", alignItems:"center", gap:6, fontSize:"0.8rem", color:"#8A8A8A" }}>
                <span style={{ width:12, height:3, background:c, borderRadius:2, display:"inline-block" }}/>
                {l}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ─────────── TESTIMONIALS ─────────── */
const Reviews = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % TESTIMONIALS.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <section style={{ padding:"100px 24px", background:"linear-gradient(180deg, #1A1A1A, #111)" }}>
      <div style={{ maxWidth:1280, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:64 }}>
          <span className="tag">Customer Reviews</span>
          <h2 className="font-display" style={{ fontSize:"clamp(2rem,4vw,3rem)", marginTop:16, fontWeight:900 }}>
            What Our <span className="gold-text">Customers</span> Say
          </h2>
        </div>

        {/* Featured */}
        <div style={{
          background:"linear-gradient(135deg, rgba(201,168,76,0.08), rgba(201,168,76,0.02))",
          border:"1px solid rgba(201,168,76,0.2)",
          borderRadius:24, padding:"40px", textAlign:"center", marginBottom:40,
          transition:"all 0.4s"
        }}>
          <img src={TESTIMONIALS[active].img} alt=""
            style={{ width:72, height:72, borderRadius:"50%", objectFit:"cover",
              border:"2px solid #C9A84C", margin:"0 auto 16px" }}/>
          <div style={{ fontSize:"1.1rem", color:"#FAF6EE", lineHeight:1.7, maxWidth:600, margin:"0 auto 20px", fontStyle:"italic" }}>
            "{TESTIMONIALS[active].text}"
          </div>
          <Stars count={5}/>
          <div style={{ marginTop:12 }}>
            <div style={{ fontWeight:700, color:"#FAF6EE" }}>{TESTIMONIALS[active].name}</div>
            <div style={{ fontSize:"0.8rem", color:"#C9A84C", marginTop:2 }}>{TESTIMONIALS[active].role} · {TESTIMONIALS[active].product}</div>
          </div>
        </div>

        {/* Dots */}
        <div style={{ display:"flex", justifyContent:"center", gap:8, marginBottom:48 }}>
          {TESTIMONIALS.map((_,i) => (
            <button key={i} onClick={() => setActive(i)} style={{
              width: i === active ? 24 : 8, height:8, borderRadius:4,
              background: i === active ? "#C9A84C" : "#333",
              border:"none", cursor:"pointer", transition:"all 0.3s"
            }}/>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:20 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="review-card" style={{ borderRadius:16, padding:"24px" }}>
              <Stars count={t.stars}/>
              <p style={{ color:"#9A9A9A", fontSize:"0.85rem", margin:"12px 0", lineHeight:1.6, fontStyle:"italic" }}>
                "{t.text}"
              </p>
              <div style={{ display:"flex", alignItems:"center", gap:12, borderTop:"1px solid rgba(255,255,255,0.06)", paddingTop:14 }}>
                <img src={t.img} alt="" style={{ width:40, height:40, borderRadius:"50%", objectFit:"cover", border:"1px solid rgba(201,168,76,0.3)" }}/>
                <div>
                  <div style={{ fontSize:"0.85rem", fontWeight:600 }}>{t.name}</div>
                  <div style={{ fontSize:"0.72rem", color:"#C9A84C" }}>{t.product}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─────────── ABOUT ─────────── */
const About = () => (
  <section style={{ padding:"100px 24px", background:"#0D0D0D" }}>
    <div style={{ maxWidth:1280, margin:"0 auto" }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center" }}
        className="grid-responsive">
        {/* Left */}
        <div>
          <span className="tag">About Oviya</span>
          <h2 className="font-display" style={{ fontSize:"clamp(2rem,4vw,3rem)", marginTop:16, marginBottom:24, fontWeight:900 }}>
            Your Trusted UK<br/><span className="gold-text">Electronics Partner</span>
          </h2>
          <p style={{ color:"#8A8A8A", lineHeight:1.8, marginBottom:20 }}>
            Founded in June 2019, Oviya Technology LTD has been serving customers across the United Kingdom
            with premium, authentic electronics from the world's most coveted brands.
          </p>
          <p style={{ color:"#8A8A8A", lineHeight:1.8, marginBottom:32 }}>
            Based in Croydon, London, we take pride in offering only 100% genuine products backed
            by full manufacturer warranties. Our expert team is always on hand to help you find
            the perfect tech for your lifestyle.
          </p>

          {/* Info Cards */}
          {[
            ["📍", "Address", "Flat 5, 13 Thornhill Road, Croydon, CR0 2XZ"],
            ["📞", "Phone", "+44 7777 664194"],
            ["✉️", "Email", "info@oviyatech.com"],
            ["📅", "Incorporated", "26 June 2019"],
          ].map(([icon, label, value]) => (
            <div key={label} style={{
              display:"flex", gap:16, alignItems:"flex-start",
              padding:"16px 0", borderBottom:"1px solid rgba(255,255,255,0.05)"
            }}>
              <span style={{ fontSize:"1.3rem", minWidth:24 }}>{icon}</span>
              <div>
                <div style={{ fontSize:"0.72rem", color:"#666", textTransform:"uppercase", letterSpacing:"0.1em" }}>{label}</div>
                <div style={{ fontSize:"0.9rem", color:"#FAF6EE", marginTop:2 }}>{value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Right */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          {[
            { img:"https://images.unsplash.com/photo-1651103213839-e10d4cb3d33d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cGhpbGlwc3xlbnwwfHwwfHx8MA%3D%3D", h:200 },
            { img:"https://images.unsplash.com/photo-1761427236022-e2a97712bfe6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHBlcnNvbiUyMHVzZSUyMGxhcHRvcHxlbnwwfHwwfHx8MA%3D%3D", h:280 },
            { img:"https://images.unsplash.com/photo-1611106387961-5f77216b2f87?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Z29wcm8lMjBoZXJvJTIwMTMlMjBjYW1lcmF8ZW58MHx8MHx8fDA%3D", h:280 },
            { img:"https://images.unsplash.com/photo-1617864064479-f203fc7897c0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHNvbnl8ZW58MHx8MHx8fDA%3D", h:200 },
          ].map((item, i) => (
            <div key={i} style={{
              borderRadius:16, overflow:"hidden",
              height:item.h,
              border:"1px solid rgba(201,168,76,0.1)",
              alignSelf: i===1||i===2 ? "end" : "start"
            }}>
              <img src={item.img} alt=""
                style={{ width:"100%", height:"100%", objectFit:"cover", display:"block",
                  transition:"transform 0.5s" }}
                onMouseOver={e => e.target.style.transform="scale(1.06)"}
                onMouseOut={e => e.target.style.transform="scale(1)"}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
    <style>{`.grid-responsive { @media(max-width:768px){grid-template-columns:1fr!important;} }`}</style>
  </section>
);

/* ─────────── CONTACT ─────────── */
const Contact = ({ prefillProduct }) => {
  const [form, setForm] = useState({ name:"", email:"", phone:"", product: prefillProduct || "", message:"", category:"" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (prefillProduct) setForm(f => ({ ...f, product: prefillProduct }));
  }, [prefillProduct]);

  const handleSubmit = () => {
    if (!form.name || !form.product) {
      alert("Please enter your name and product name.");
      return;
    }
    setSending(true);
    const subject = encodeURIComponent(`Enquiry: ${form.product} — from ${form.name}`);
    const body = encodeURIComponent(
      `Hello Oviya Technology Team,\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nProduct Interest: ${form.product}\nCategory: ${form.category}\n\nMessage:\n${form.message}\n\nThank you.`
    );
    window.open(`mailto:info@oviyatech.com?subject=${subject}&body=${body}`, "_blank");
    setTimeout(() => { setSending(false); setSent(true); }, 800);
  };

  return (
    <section style={{ padding:"100px 24px", background:"linear-gradient(180deg, #1A1A1A, #0D0D0D)" }}>
      <div style={{ maxWidth:900, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:60 }}>
          <span className="tag">Get in Touch</span>
          <h2 className="font-display" style={{ fontSize:"clamp(2rem,4vw,3rem)", marginTop:16, fontWeight:900 }}>
            Contact <span className="gold-text">Oviya Tech</span>
          </h2>
          <p style={{ color:"#8A8A8A", marginTop:12 }}>Enter your name and product interest — we'll get back to you within hours</p>
        </div>

        {sent ? (
          <div style={{ textAlign:"center", padding:"60px 40px" }}>
            <div style={{ fontSize:"4rem", marginBottom:20 }}>✅</div>
            <h3 className="font-display" style={{ fontSize:"1.8rem", color:"#C9A84C" }}>Enquiry Sent!</h3>
            <p style={{ color:"#8A8A8A", marginTop:12 }}>Your email client has opened. We'll respond within 24 hours.</p>
            <button className="btn-gold" onClick={() => { setSent(false); setForm({ name:"", email:"", phone:"", product:"", message:"", category:"" }); }}
              style={{ marginTop:24, padding:"12px 32px", borderRadius:50 }}>
              Send Another
            </button>
          </div>
        ) : (
          <div style={{
            background:"linear-gradient(135deg, #1E1E1E, #181818)",
            border:"1px solid rgba(201,168,76,0.15)",
            borderRadius:24, padding:"40px"
          }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }} className="grid-responsive">
              {/* Name */}
              <div>
                <label style={{ fontSize:"0.78rem", color:"#8A8A8A", textTransform:"uppercase", letterSpacing:"0.08em", display:"block", marginBottom:8 }}>
                  Your Name *
                </label>
                <input value={form.name} onChange={e => setForm({...form, name:e.target.value})}
                  placeholder="John Smith"
                  style={{ width:"100%", padding:"13px 16px", borderRadius:12, fontSize:"0.9rem" }}/>
              </div>

              {/* Product */}
              <div>
                <label style={{ fontSize:"0.78rem", color:"#8A8A8A", textTransform:"uppercase", letterSpacing:"0.08em", display:"block", marginBottom:8 }}>
                  Product Name *
                </label>
                <input value={form.product} onChange={e => setForm({...form, product:e.target.value})}
                  placeholder="e.g. iPhone 16 Pro Max"
                  style={{ width:"100%", padding:"13px 16px", borderRadius:12, fontSize:"0.9rem" }}/>
              </div>

              {/* Email */}
              <div>
                <label style={{ fontSize:"0.78rem", color:"#8A8A8A", textTransform:"uppercase", letterSpacing:"0.08em", display:"block", marginBottom:8 }}>
                  Email Address
                </label>
                <input type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})}
                  placeholder="john@example.com"
                  style={{ width:"100%", padding:"13px 16px", borderRadius:12, fontSize:"0.9rem" }}/>
              </div>

              {/* Phone */}
              <div>
                <label style={{ fontSize:"0.78rem", color:"#8A8A8A", textTransform:"uppercase", letterSpacing:"0.08em", display:"block", marginBottom:8 }}>
                  Phone Number
                </label>
                <input value={form.phone} onChange={e => setForm({...form, phone:e.target.value})}
                  placeholder="+44 ..."
                  style={{ width:"100%", padding:"13px 16px", borderRadius:12, fontSize:"0.9rem" }}/>
              </div>

              {/* Category */}
              <div style={{ gridColumn:"1/-1" }}>
                <label style={{ fontSize:"0.78rem", color:"#8A8A8A", textTransform:"uppercase", letterSpacing:"0.08em", display:"block", marginBottom:8 }}>
                  Category
                </label>
                <select value={form.category} onChange={e => setForm({...form, category:e.target.value})}
                  style={{ width:"100%", padding:"13px 16px", borderRadius:12, fontSize:"0.9rem", cursor:"pointer" }}>
                  <option value="">Select a category</option>
                  {CATEGORIES.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}
                </select>
              </div>

              {/* Message */}
              <div style={{ gridColumn:"1/-1" }}>
                <label style={{ fontSize:"0.78rem", color:"#8A8A8A", textTransform:"uppercase", letterSpacing:"0.08em", display:"block", marginBottom:8 }}>
                  Message
                </label>
                <textarea value={form.message} onChange={e => setForm({...form, message:e.target.value})}
                  placeholder="Tell us more about what you're looking for, any specific model, colour preference, quantity, etc."
                  rows={4}
                  style={{ width:"100%", padding:"13px 16px", borderRadius:12, fontSize:"0.9rem", resize:"vertical" }}/>
              </div>
            </div>

            <div style={{ marginTop:28, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
              <div style={{ fontSize:"0.8rem", color:"#666" }}>
                📧 Sends to: <span style={{ color:"#C9A84C" }}>info@oviyatech.com</span>
              </div>
              <button className="btn-gold" onClick={handleSubmit}
                style={{ padding:"14px 40px", borderRadius:50, fontSize:"0.95rem", minWidth:180 }}
                disabled={sending}>
                {sending ? "Opening Email..." : "Send Enquiry →"}
              </button>
            </div>
          </div>
        )}

        {/* Contact Cards */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))", gap:16, marginTop:40 }}>
          {[
            ["📞", "Call Us", "+44 7777 664194", "Mon–Sat 9am–7pm"],
            ["✉️", "Email Us", "info@oviyatech.com", "Reply within 24h"],
            ["📍", "Visit Us", "Flat 5, 13 Thornhill Rd", "Croydon CR0 2XZ"],
          ].map(([icon, title, val, sub]) => (
            <div key={title} className="glass-card" style={{ borderRadius:16, padding:"24px", textAlign:"center" }}>
              <div style={{ fontSize:"2rem", marginBottom:8 }}>{icon}</div>
              <div style={{ fontSize:"0.72rem", color:"#666", textTransform:"uppercase", letterSpacing:"0.1em" }}>{title}</div>
              <div style={{ fontSize:"0.9rem", color:"#FAF6EE", fontWeight:600, marginTop:4 }}>{val}</div>
              <div style={{ fontSize:"0.75rem", color:"#8A8A8A", marginTop:4 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─────────── FOOTER ─────────── */
const Footer = ({ setActiveSection }) => (
  <footer style={{ background:"#060606", borderTop:"1px solid rgba(201,168,76,0.1)", padding:"60px 24px 30px" }}>
    <div style={{ maxWidth:1280, margin:"0 auto" }}>
      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:48, marginBottom:48 }}
        className="grid-4-responsive">
        {/* Brand */}
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20, cursor:"pointer" }}>
            <div style={{
              width:40, height:40, borderRadius:10,
              background:"linear-gradient(135deg, #C9A84C, #E8C870)",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:20, fontWeight:900, color:"#0D0D0D"
            }}>O</div>
            <div>
              <div style={{ fontFamily:"'Playfair Display', serif", fontSize:"1.2rem", fontWeight:700, color:"#FAF6EE" }}>Oviya Technology</div>
              <div style={{ fontSize:"0.6rem", color:"#C9A84C", letterSpacing:"0.15em" }}>PREMIUM ELECTRONICS · EST. 2019</div>
            </div>
          </div>
          <p style={{ color:"#666", fontSize:"0.85rem", lineHeight:1.7, maxWidth:280 }}>
            Your trusted UK partner for premium electronics. Authorised dealer for Apple, Sony, Samsung and 50+ international brands.
          </p>
          <div style={{ marginTop:20, display:"flex", gap:10 }}>
            {["📘","🐦","📸","▶️"].map((icon,i) => (
              <div key={i} style={{
                width:36, height:36, borderRadius:10,
                background:"rgba(201,168,76,0.08)", border:"1px solid rgba(201,168,76,0.15)",
                display:"flex", alignItems:"center", justifyContent:"center",
                cursor:"pointer", fontSize:"1rem",
                transition:"all 0.2s"
              }}
                onMouseOver={e => { e.currentTarget.style.background="rgba(201,168,76,0.2)"; }}
                onMouseOut={e => { e.currentTarget.style.background="rgba(201,168,76,0.08)"; }}
              >{icon}</div>
            ))}
          </div>
        </div>

        {/* Links */}
        {[
          ["Quick Links", ["Home","Products","Brands","Reviews","About","Contact"]],
          ["Categories", ["Smartphones","Laptops","Audio","Wearables","Gaming","Cameras"]],
          ["Support", ["FAQ","Warranty","Shipping","Returns","Track Order","Sitemap"]],
        ].map(([title, links]) => (
          <div key={title}>
            <h4 style={{ color:"#C9A84C", fontSize:"0.8rem", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:20 }}>{title}</h4>
            {links.map(l => (
              <div key={l} style={{ marginBottom:10 }}>
                <span onClick={() => setActiveSection(l)} style={{
                  color:"#666", fontSize:"0.85rem", cursor:"pointer",
                  transition:"color 0.2s"
                }}
                  onMouseOver={e => e.target.style.color="#C9A84C"}
                  onMouseOut={e => e.target.style.color="#666"}
                >{l}</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="section-divider" style={{ marginBottom:24 }}/>

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
        <div style={{ fontSize:"0.78rem", color:"#444" }}>
          © 2024 Oviya Technology LTD. Company incorporated 26 June 2019. All rights reserved.
        </div>
        <div style={{ display:"flex", gap:20 }}>
          {["Privacy Policy","Terms & Conditions","Cookies"].map(l => (
            <span key={l} style={{ fontSize:"0.75rem", color:"#444", cursor:"pointer",
              transition:"color 0.2s" }}
              onMouseOver={e => e.target.style.color="#C9A84C"}
              onMouseOut={e => e.target.style.color="#444"}>{l}</span>
          ))}
        </div>
      </div>
    </div>
    <style>{`
      @media(max-width:768px){
        .grid-4-responsive{grid-template-columns:1fr!important;}
      }
    `}</style>
  </footer>
);

/* ─────────── SCROLL TO TOP ─────────── */
const ScrollTop = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", t);
    return () => window.removeEventListener("scroll", t);
  }, []);
  if (!visible) return null;
  return (
    <button onClick={() => window.scrollTo({ top:0, behavior:"smooth" })}
      className="animate-pulse-gold"
      style={{
        position:"fixed", bottom:30, right:30, zIndex:999,
        width:48, height:48, borderRadius:"50%",
        background:"linear-gradient(135deg, #C9A84C, #E8C870)",
        border:"none", cursor:"pointer", fontSize:"1.2rem",
        display:"flex", alignItems:"center", justifyContent:"center",
        color:"#0D0D0D", fontWeight:700
      }}>↑</button>
  );
};

/* ─────────── WHATSAPP FLOAT ─────────── */
const WhatsApp = () => (
  <a href="https://wa.me/447777664194?text=Hello%20Oviya%20Technology!%20I%27m%20interested%20in%20your%20electronics."
    target="_blank" rel="noreferrer"
    style={{
      position:"fixed", bottom:90, right:30, zIndex:999,
      width:52, height:52, borderRadius:"50%",
      background:"#25D366", display:"flex", alignItems:"center", justifyContent:"center",
      fontSize:"1.6rem", textDecoration:"none",
      boxShadow:"0 4px 20px rgba(37,211,102,0.4)",
      transition:"transform 0.3s"
    }}
    onMouseOver={e => e.currentTarget.style.transform="scale(1.1)"}
    onMouseOut={e => e.currentTarget.style.transform="scale(1)"}
    title="Chat on WhatsApp"
  >💬</a>
);

/* ─────────── ANNOUNCEMENT BAR ─────────── */
const AnnouncementBar = () => {
  const msgs = [
    "🎉 Free UK delivery on all orders · Fast dispatch from Croydon, London",
    "📱 Latest iPhone 16 Pro Max now in stock — enquire today!",
    "🎧 Sony WH-1000XM5 available — contact us for exclusive deals",
    "⭐ 4.9/5 rating from 12,000+ happy customers across the UK",
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i+1) % msgs.length), 3500);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{
      background:"linear-gradient(90deg, #C9A84C, #E8C870, #C9A84C)",
      backgroundSize:"200% 100%",
      animation:"gradientShift 4s ease infinite",
      color:"#0D0D0D", textAlign:"center",
      padding:"9px 24px", fontSize:"0.8rem", fontWeight:600,
      letterSpacing:"0.03em"
    }}>
      {msgs[idx]}
    </div>
  );
};

/* ─────────── MAIN APP ─────────── */
export default function App() {
  const [activeSection, setActiveSection] = useState("Home");
  const [cartCount, setCartCount] = useState(0);
  const [contactProduct, setContactProduct] = useState("");

  const sectionRef = useRef(null);

  const navigate = (section) => {
    setActiveSection(section);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 50);
  };

  const sections = {
    Home: () => (
      <>
        <Hero setActiveSection={navigate}/>
        <Stats/>
        <Products setActiveSection={navigate} setContactProduct={setContactProduct}/>
        <Brands/>
        <Reviews/>
        <About/>
        <Contact prefillProduct={contactProduct}/>
      </>
    ),
    Products: () => <div style={{ paddingTop:80 }}><Products setActiveSection={navigate} setContactProduct={setContactProduct}/></div>,
    Brands: () => <div style={{ paddingTop:80 }}><Brands/></div>,
    Reviews: () => <div style={{ paddingTop:80 }}><Reviews/></div>,
    About: () => <div style={{ paddingTop:80 }}><About/></div>,
    Contact: () => <div style={{ paddingTop:80 }}><Contact prefillProduct={contactProduct}/></div>,
  };

  const Section = sections[activeSection] || sections["Home"];

  return (
    <div style={{ minHeight:"100vh", background:"#1A1A1A" }}>
      <GlobalStyles/>
      <AnnouncementBar/>
      <Navbar activeSection={activeSection} setActiveSection={navigate} cartCount={cartCount}/>
      <main ref={sectionRef}>
        <Section/>
      </main>
      <Footer setActiveSection={navigate}/>
      <ScrollTop/>
      <WhatsApp/>
    </div>
  );
}