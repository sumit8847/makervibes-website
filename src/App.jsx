import { useState, useEffect, useRef, useCallback } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const COLORS = {
  obsidian: "#0a0a0a",
  carbon: "#111111",
  ash: "#1a1a1a",
  smoke: "#2a2a2a",
  mist: "#3a3a3a",
  chalk: "#f5f0eb",
  ivory: "#faf7f2",
  gold: "#c8a96e",
  goldLight: "#e8c98e",
  goldDark: "#a07840",
  rose: "#c4927a",
  sage: "#8a9e8c",
  cream: "#f0e8d8",
};

const FONTS = {
  display: "'Playfair Display', Georgia, serif",
  body: "'Cormorant Garamond', Georgia, serif",
  sans: "'DM Sans', system-ui, sans-serif",
  mono: "'JetBrains Mono', monospace",
};

// ─── GLOBAL STYLES ─────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    
    :root {
      --obsidian: #0a0a0a;
      --carbon: #111111;
      --ash: #1a1a1a;
      --smoke: #2a2a2a;
      --gold: #c8a96e;
      --gold-light: #e8c98e;
      --gold-dark: #a07840;
      --chalk: #f5f0eb;
      --ivory: #faf7f2;
      --rose: #c4927a;
      --cream: #f0e8d8;
    }

    html { scroll-behavior: smooth; }

    body {
      background: var(--obsidian);
      color: var(--chalk);
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 18px;
      line-height: 1.7;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    ::selection { background: var(--gold); color: var(--obsidian); }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--carbon); }
    ::-webkit-scrollbar-thumb { background: var(--gold-dark); border-radius: 2px; }

    .font-display { font-family: 'Playfair Display', Georgia, serif; }
    .font-sans { font-family: 'DM Sans', system-ui, sans-serif; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(40px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideRight {
      from { transform: scaleX(0); }
      to { transform: scaleX(1); }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-12px); }
    }
    @keyframes shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
    @keyframes grain {
      0%, 100% { transform: translate(0,0); }
      10% { transform: translate(-2%, -3%); }
      30% { transform: translate(3%, 2%); }
      50% { transform: translate(-1%, 4%); }
      70% { transform: translate(4%, -1%); }
      90% { transform: translate(-3%, 1%); }
    }
    @keyframes borderDraw {
      from { stroke-dashoffset: 400; }
      to { stroke-dashoffset: 0; }
    }

    .animate-fadeUp { animation: fadeUp 0.8s ease forwards; }
    .animate-fadeIn { animation: fadeIn 1s ease forwards; }
    .animate-float { animation: float 4s ease-in-out infinite; }
    .animate-shimmer {
      background: linear-gradient(90deg, var(--gold-dark), var(--gold-light), var(--gold-dark));
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: shimmer 3s linear infinite;
    }
    .animate-spin { animation: spin 1s linear infinite; }
    .animate-pulse { animation: pulse 2s ease infinite; }

    .grain::after {
      content: '';
      position: fixed;
      inset: -50%;
      width: 200%;
      height: 200%;
      opacity: 0.035;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
      pointer-events: none;
      z-index: 9999;
      animation: grain 0.5s steps(1) infinite;
    }

    .gold-line {
      display: inline-block;
      width: 60px;
      height: 1px;
      background: linear-gradient(90deg, var(--gold), transparent);
    }

    .gold-border-gradient {
      background: linear-gradient(var(--ash), var(--ash)) padding-box,
                  linear-gradient(135deg, var(--gold), var(--gold-dark)) border-box;
      border: 1px solid transparent;
    }

    .text-gold { color: var(--gold); }
    .text-chalk { color: var(--chalk); }
    .text-ivory { color: var(--ivory); }
    .bg-obsidian { background: var(--obsidian); }
    .bg-carbon { background: var(--carbon); }
    .bg-ash { background: var(--ash); }

    .luxury-shadow { box-shadow: 0 25px 80px rgba(0,0,0,0.6), 0 8px 20px rgba(0,0,0,0.4); }
    .gold-glow { box-shadow: 0 0 30px rgba(200,169,110,0.2); }
    .gold-text-glow { text-shadow: 0 0 40px rgba(200,169,110,0.4); }

    .hover-lift {
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .hover-lift:hover {
      transform: translateY(-4px);
      box-shadow: 0 30px 80px rgba(0,0,0,0.5);
    }

    .masonry-grid {
      columns: 1;
      column-gap: 16px;
    }
    @media (min-width: 640px) { .masonry-grid { columns: 2; } }
    @media (min-width: 1024px) { .masonry-grid { columns: 3; } }

    .masonry-item {
      break-inside: avoid;
      margin-bottom: 16px;
    }

    .section-reveal {
      opacity: 0;
      transform: translateY(40px);
      transition: opacity 0.8s ease, transform 0.8s ease;
    }
    .section-reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }

    .nav-link {
      position: relative;
      font-family: 'DM Sans', sans-serif;
      font-size: 13px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: rgba(245,240,235,0.7);
      text-decoration: none;
      transition: color 0.3s ease;
      cursor: pointer;
    }
    .nav-link::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 0;
      height: 1px;
      background: var(--gold);
      transition: width 0.3s ease;
    }
    .nav-link:hover { color: var(--gold); }
    .nav-link:hover::after { width: 100%; }
    .nav-link.active { color: var(--gold); }
    .nav-link.active::after { width: 100%; }

    button { cursor: pointer; border: none; outline: none; }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 14px 32px;
      background: linear-gradient(135deg, var(--gold), var(--gold-dark));
      color: var(--obsidian);
      font-family: 'DM Sans', sans-serif;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      border: none;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }
    .btn-primary::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, var(--gold-light), var(--gold));
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    .btn-primary:hover::before { opacity: 1; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(200,169,110,0.3); }

    .btn-outline {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 13px 32px;
      background: transparent;
      color: var(--chalk);
      font-family: 'DM Sans', sans-serif;
      font-size: 13px;
      font-weight: 500;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      border: 1px solid rgba(245,240,235,0.3);
      transition: all 0.3s ease;
    }
    .btn-outline:hover {
      border-color: var(--gold);
      color: var(--gold);
      transform: translateY(-2px);
    }

    .btn-ghost {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      background: transparent;
      color: var(--gold);
      font-family: 'DM Sans', sans-serif;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      border: 1px solid rgba(200,169,110,0.3);
      transition: all 0.3s ease;
    }
    .btn-ghost:hover {
      background: rgba(200,169,110,0.1);
      border-color: var(--gold);
    }

    input, textarea, select {
      background: var(--smoke);
      border: 1px solid rgba(245,240,235,0.1);
      color: var(--chalk);
      font-family: 'Cormorant Garamond', serif;
      font-size: 16px;
      padding: 14px 18px;
      width: 100%;
      transition: border-color 0.3s ease;
      outline: none;
    }
    input::placeholder, textarea::placeholder { color: rgba(245,240,235,0.3); }
    input:focus, textarea:focus, select:focus { border-color: var(--gold); }
    select option { background: var(--smoke); }

    .card-hover {
      transition: all 0.4s ease;
    }
    .card-hover:hover {
      transform: translateY(-6px);
      box-shadow: 0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(200,169,110,0.2);
    }

    .stat-number {
      font-family: 'Playfair Display', serif;
      font-size: clamp(2.5rem, 5vw, 4rem);
      color: var(--gold);
      line-height: 1;
    }

    .section-label {
      font-family: 'DM Sans', sans-serif;
      font-size: 11px;
      letter-spacing: 0.25em;
      text-transform: uppercase;
      color: var(--gold);
    }

    .section-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(2rem, 5vw, 3.5rem);
      line-height: 1.2;
      color: var(--chalk);
    }

    .hero-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(2.8rem, 8vw, 7rem);
      line-height: 1.05;
      letter-spacing: -0.02em;
    }

    .divider-gold {
      width: 80px;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--gold), transparent);
      margin: 0 auto;
    }

    .tag {
      display: inline-block;
      padding: 4px 12px;
      background: rgba(200,169,110,0.1);
      border: 1px solid rgba(200,169,110,0.3);
      color: var(--gold);
      font-family: 'DM Sans', sans-serif;
      font-size: 11px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    .portfolio-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, transparent 40%, rgba(10,10,10,0.9) 100%);
      opacity: 0;
      transition: opacity 0.4s ease;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 24px;
    }
    .portfolio-item:hover .portfolio-overlay { opacity: 1; }
    .portfolio-item:hover img { transform: scale(1.05); }
    .portfolio-item img { transition: transform 0.6s ease; }

    .testimonial-card {
      background: var(--ash);
      border: 1px solid rgba(245,240,235,0.06);
      padding: 40px;
      position: relative;
    }
    .testimonial-card::before {
      content: '"';
      position: absolute;
      top: -20px;
      left: 30px;
      font-family: 'Playfair Display', serif;
      font-size: 120px;
      color: var(--gold);
      opacity: 0.15;
      line-height: 1;
    }

    .faq-item {
      border-bottom: 1px solid rgba(245,240,235,0.08);
    }

    .package-card {
      background: var(--ash);
      border: 1px solid rgba(245,240,235,0.06);
      padding: 40px;
      position: relative;
      transition: all 0.4s ease;
    }
    .package-card.featured {
      background: linear-gradient(180deg, rgba(200,169,110,0.08), rgba(200,169,110,0.02));
      border-color: rgba(200,169,110,0.4);
    }
    .package-card:hover {
      border-color: rgba(200,169,110,0.3);
      transform: translateY(-4px);
    }

    .admin-sidebar {
      background: var(--carbon);
      border-right: 1px solid rgba(245,240,235,0.06);
      width: 260px;
      min-height: 100vh;
    }

    .admin-card {
      background: var(--ash);
      border: 1px solid rgba(245,240,235,0.06);
      padding: 24px;
      transition: border-color 0.3s ease;
    }

    .status-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 12px;
      border-radius: 0;
      font-family: 'DM Sans', sans-serif;
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.05em;
    }
    .status-pending { background: rgba(200,169,110,0.15); color: var(--gold); }
    .status-confirmed { background: rgba(138,158,140,0.15); color: #8a9e8c; }
    .status-completed { background: rgba(245,240,235,0.1); color: var(--chalk); }
    .status-cancelled { background: rgba(196,146,122,0.15); color: var(--rose); }

    .mobile-menu {
      position: fixed;
      inset: 0;
      background: var(--carbon);
      z-index: 100;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 8px;
      transform: translateX(100%);
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .mobile-menu.open { transform: translateX(0); }

    .mobile-nav-link {
      font-family: 'Playfair Display', serif;
      font-size: 2rem;
      color: rgba(245,240,235,0.7);
      text-decoration: none;
      transition: color 0.3s ease;
      cursor: pointer;
      padding: 8px 0;
    }
    .mobile-nav-link:hover { color: var(--gold); }

    .whatsapp-float {
      position: fixed;
      bottom: 24px;
      right: 24px;
      width: 56px;
      height: 56px;
      background: #25d366;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 200;
      box-shadow: 0 4px 20px rgba(37,211,102,0.4);
      transition: transform 0.3s ease;
    }
    .whatsapp-float:hover { transform: scale(1.1); }

    .lightbox {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.95);
      z-index: 300;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    @media (max-width: 768px) {
      .section-title { font-size: 2rem; }
      .hero-title { font-size: 2.8rem; }
      .testimonial-card { padding: 28px; }
      .package-card { padding: 28px; }
    }

    .progress-bar {
      height: 2px;
      background: linear-gradient(90deg, var(--gold), var(--gold-dark));
      position: fixed;
      top: 0;
      left: 0;
      z-index: 1000;
      transition: width 0.1s ease;
    }

    .toast {
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%) translateY(100px);
      background: var(--ash);
      border: 1px solid rgba(200,169,110,0.4);
      color: var(--chalk);
      padding: 16px 32px;
      font-family: 'DM Sans', sans-serif;
      font-size: 14px;
      z-index: 500;
      transition: transform 0.4s ease;
      white-space: nowrap;
    }
    .toast.show { transform: translateX(-50%) translateY(0); }

    table { width: 100%; border-collapse: collapse; }
    th {
      font-family: 'DM Sans', sans-serif;
      font-size: 11px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: rgba(245,240,235,0.5);
      padding: 12px 16px;
      border-bottom: 1px solid rgba(245,240,235,0.08);
      text-align: left;
    }
    td {
      padding: 14px 16px;
      border-bottom: 1px solid rgba(245,240,235,0.05);
      font-size: 15px;
      color: rgba(245,240,235,0.8);
    }
    tr:hover td { background: rgba(245,240,235,0.02); }

    .tab-btn {
      font-family: 'DM Sans', sans-serif;
      font-size: 12px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 10px 20px;
      background: transparent;
      color: rgba(245,240,235,0.5);
      border: 1px solid rgba(245,240,235,0.1);
      transition: all 0.3s ease;
    }
    .tab-btn.active, .tab-btn:hover {
      background: rgba(200,169,110,0.1);
      border-color: var(--gold);
      color: var(--gold);
    }

    .counter { display: inline-block; }
  `}</style>
);

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Icon = {
  Menu: () => <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M3 12h18M3 6h18M3 18h18"/></svg>,
  X: () => <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>,
  ArrowRight: () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
  ArrowLeft: () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>,
  Camera: () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg>,
  Star: ({ filled }) => <svg width="16" height="16" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>,
  Check: () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>,
  Plus: () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>,
  ChevronDown: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>,
  ChevronUp: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M18 15l-6-6-6 6"/></svg>,
  MapPin: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  Phone: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013 9.5a19.79 19.79 0 01-3.07-8.67A2 2 0 011.92 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
  Mail: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 8l10 6 10-6"/></svg>,
  Instagram: () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>,
  Calendar: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
  Dashboard: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
  Users: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
  Image: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
  Settings: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
  LogOut: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>,
  WhatsApp: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>,
  TrendingUp: () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  FileText: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  Eye: () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  Edit: () => <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  Trash: () => <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6M10 11v6M14 11v6M9 6V4h6v2"/></svg>,
  Send: () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  Lock: () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>,
  User: () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Award: () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>,
  Heart: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>,
};

// ─── MOCK DATA (SERIES WISE) ──────────────────────────────────────────────────
// ─── MOCK DATA (9 IMAGES PER SECTION SERIES) ──────────────────────────────────
const PORTFOLIO_DATA = [
  // ─── WEDDING SERIES (IDs 1-9) ───
  { id: 1, category: "Wedding", title: "The Royal Entrance", aspect: "tall", gradient: "url('/images/wedding-1.jpg') center/cover no-repeat" },
  { id: 2, category: "Wedding", title: "Grand Family Traditions", aspect: "square", gradient: "url('/images/wedding-2.jpg') center/cover no-repeat" },
  { id: 3, category: "Wedding", title: "Vibrant Stage Smiles", aspect: "wide", gradient: "url('/images/wedding-3.jpg') center/cover no-repeat" },
  { id: 4, category: "Wedding", title: "Sacred Rituals & Union", aspect: "tall", gradient: "url('/images/wedding-4.jpg') center/cover no-repeat" },
  { id: 5, category: "Wedding", title: "The Majestic Groom", aspect: "tall", gradient: "url('/images/wedding-5.jpg') center/cover no-repeat" },
  { id: 6, category: "Wedding", title: "Vows Under The Chandelier", aspect: "tall", gradient: "url('/images/wedding-6.jpg') center/cover no-repeat" },
  { id: 7, category: "Wedding", title: "The Sacred Mandap Canopy", aspect: "wide", gradient: "url('/images/wedding-7.jpg') center/cover no-repeat" },
  { id: 8, category: "Wedding", title: "Holy Phere Moments", aspect: "wide", gradient: "url('/images/wedding-8.jpg') center/cover no-repeat" },
  { id: 9, category: "Wedding", title: "The Golden Bride Portrait", aspect: "tall", gradient: "url('/images/wedding-9.jpg') center/cover no-repeat" },

  // ─── PORTRAIT SERIES (IDs 11-19) ───
  { id: 11, category: "Portrait", title: "Midnight Horseback Romance", aspect: "wide", gradient: "url('/images/portrait-1.jpg') center/cover no-repeat" },
  { id: 12, category: "Portrait", title: "Serene Waterside Embrace", aspect: "wide", gradient: "url('/images/portrait-2.jpg') center/cover no-repeat" },
  { id: 13, category: "Portrait", title: "Heritage Courtyard Walk", aspect: "tall", gradient: "url('/images/portrait-3.jpg') center/cover no-repeat" },
  { id: 14, category: "Portrait", title: "Framed In Love", aspect: "tall", gradient: "url('/images/portrait-4.jpg') center/cover no-repeat" },
  { id: 15, category: "Portrait", title: "Rustic Village Trails", aspect: "wide", gradient: "url('/images/portrait-5.jpg') center/cover no-repeat" },
  { id: 16, category: "Portrait", title: "Palace Architecture Gaze", aspect: "tall", gradient: "url('/images/portrait-6.jpg') center/cover no-repeat" },
  { id: 17, category: "Portrait", title: "Fortress Love Stories", aspect: "tall", gradient: "url('/images/portrait-7.jpg') center/cover no-repeat" },
  { id: 18, category: "Portrait", title: "Candid Retro Newspaper", aspect: "wide", gradient: "url('/images/portrait-8.jpg') center/cover no-repeat" },
  { id: 19, category: "Portrait", title: "Stairway To Togetherness", aspect: "wide", gradient: "url('/images/portrait-9.jpg') center/cover no-repeat" },

  // ─── FASHION SERIES (IDs 21-29) ───
  { id: 21, category: "Fashion", title: "Sunroof Cinematic Ride", aspect: "wide", gradient: "url('/images/fashion-1.jpg') center/cover no-repeat" },
  { id: 22, category: "Fashion", title: "Forest Pathway Walk", aspect: "tall", gradient: "url('/images/fashion-2.jpg') center/cover no-repeat" },
  { id: 23, category: "Fashion", title: "Vintage Car Chronicles", aspect: "wide", gradient: "url('/images/fashion-3.jpg') center/cover no-repeat" },
  { id: 24, category: "Fashion", title: "Night Glow Intimacy", aspect: "wide", gradient: "url('/images/fashion-4.jpg') center/cover no-repeat" },
  { id: 25, category: "Fashion", title: "Dreamy Canopy Dinner", aspect: "tall", gradient: "url('/images/fashion-5.jpg') center/cover no-repeat" },
  { id: 26, category: "Fashion", title: "Shadows In The Dark", aspect: "wide", gradient: "url('/images/fashion-6.jpg') center/cover no-repeat" },
  { id: 27, category: "Fashion", title: "Pure Lakeside Grace", aspect: "tall", gradient: "url('/images/fashion-7.jpg') center/cover no-repeat" },
  { id: 28, category: "Fashion", title: "Reflection Of Love", aspect: "wide", gradient: "url('/images/fashion-8.jpg') center/cover no-repeat" },
  { id: 29, category: "Fashion", title: "Step-Well Royal Aesthetics", aspect: "wide", gradient: "url('/images/fashion-9.jpg') center/cover no-repeat" },

  // ─── EVENTS SERIES (IDs 31-39) ───
  { id: 31, category: "Events", title: "Auspicious Haldi Beginnings", aspect: "wide", gradient: "url('/images/event-1.jpg') center/cover no-repeat" },
  { id: 32, category: "Events", title: "Traditional Wedding Rituals", aspect: "wide", gradient: "url('/images/event-2.jpg') center/cover no-repeat" },
  { id: 33, category: "Events", title: "Joyous Yellow Festivities", aspect: "wide", gradient: "url('/images/event-3.jpg') center/cover no-repeat" },
  { id: 34, category: "Events", title: "Bride To Be Celebration", aspect: "wide", gradient: "url('/images/event-4.jpg') center/cover no-repeat" },
  { id: 35, category: "Events", title: "Dancing The Night Away", aspect: "tall", gradient: "url('/images/event-5.jpg') center/cover no-repeat" },
  { id: 36, category: "Events", title: "Candid Festive Laughs", aspect: "wide", gradient: "url('/images/event-6.jpg') center/cover no-repeat" },
  { id: 37, category: "Events", title: "Colorful Sangeet Vibrance", aspect: "wide", gradient: "url('/images/event-7.jpg') center/cover no-repeat" },
  { id: 38, category: "Events", title: "Pre-Wedding Festive Joy", aspect: "wide", gradient: "url('/images/event-8.jpg') center/cover no-repeat" },
  { id: 39, category: "Events", title: "Cultural Traditions In Motion", aspect: "wide", gradient: "url('/images/event-9.jpg') center/cover no-repeat" },
];
const TESTIMONIALS = [
  { id: 1, name: "Priya Sharma", role: "Bride — Udaipur Wedding", rating: 5, text: "The Maker Vibes team didn't just capture our wedding — they told our love story. Every frame is a painting. We cry happy tears every time we look at our album.", avatar: "PS" },
  { id: 2, name: "Rohit Mehra", role: "CEO, Mehra Enterprises", rating: 5, text: "For our annual corporate gala, they delivered cinematic coverage that made our brand look world-class. Exceptional professionalism from inquiry to final delivery.", avatar: "RM" },
  { id: 3, name: "Kavya Reddy", role: "Fashion Designer", rating: 5, text: "Working with TMV for my collection launch was transformative. They understood the aesthetic instantly and elevated every look beyond expectation.", avatar: "KR" },
  { id: 4, name: "Arjun Patel", role: "Groom — Jaipur Wedding", rating: 5, text: "From the first consultation call, I knew we were in extraordinary hands. The pre-wedding shoot in Rajasthan is genuinely magazine-quality.", avatar: "AP" },
];

const SERVICES = [
  { icon: "✧", title: "Signature Weddings", desc: "Authentic, raw, and cinematic storytelling of your big day. We focus on capturing real, unscripted emotions over forced poses.", price: "Custom Quote" },
  { icon: "🎞️", title: "Pre-Wedding Stills & Films", desc: "Your unique love story captured at breathtaking locations. We design custom concepts that match your personality and vibe.", price: "Starting ₹35,000" },
  { icon: "🥂", title: "Luxury Events", desc: "Discreet and premium visual coverage for high-profile events, corporate galas, and intimate private celebrations.", price: "Starting ₹25,000" },
  { icon: "✨", title: "Editorial Portraits", desc: "High-end studio and natural light portrait sessions designed for artists, founders, and personal branding.", price: "Starting ₹15,000" },
  { icon: "📸", title: "Fashion Campaigns", desc: "Creative brand campaigns and lookbooks crafted with industry-standard lighting, styling, and retouching.", price: "Custom Quote" },
  { icon: "✦", title: "Commercial Projects", desc: "Scroll-stopping commercial and product photography designed to elevate your brand's digital presence.", price: "On Request" }
];

const PACKAGES = [
  {
    name: "Silver Package",
    price: "₹14,999",
    desc: "Perfect for intimate occasions",
    features: ["6 Hours Coverage", "1 Photographer", "500+ Edited Images", "Online Gallery", "10 Premium Prints", "2-Week Delivery"],
    featured: false,
  },
  {
    name: "Luminary",
    price: "₹35,999",
    desc: "Our most sought-after experience",
    features: ["10 Hours Coverage", "2 Photographers", "1000+ Edited Images", "Cinematic Highlight Film", "Premium Album (60 pages)", "Same-Day Preview", "1 Pre-Wedding Session", "Priority Delivery"],
    featured: true,
  },
  {
    name: "Legacy",
    price: "₹,89,999",
    desc: "The complete signature experience",
    features: ["Full Day + Evening", "3 Photographers + Videographer", "Unlimited Edited Images", "Full Feature Film (60 min)", "Heirloom Album", "Pre-Wedding + Engagement", "Drone Coverage", "Private Gallery App", "Printed Coffee Table Book"],
    featured: false,
  },
];

const FAQS = [
  { q: "How far in advance should we book?", a: "We recommend booking 6-12 months in advance for weddings, especially for peak season (Oct-Feb). For other sessions, 4-6 weeks is usually sufficient, though we accommodate last-minute bookings based on availability." },
  { q: "What's included in the online gallery?", a: "Your private online gallery includes all fully edited high-resolution images in a beautiful presentation interface. You can download, share, and order prints directly. Galleries are accessible for 2 years from delivery." },
  { q: "Do you travel for destination shoots?", a: "Absolutely. We've covered weddings across India and internationally — Udaipur, Goa, Rajasthan, Bali, Maldives, and Europe. Travel and accommodation costs are billed separately at actuals." },
  { q: "What's your editing style?", a: "Our signature style is cinematic, film-inspired with rich tones, beautiful skin rendering, and emotional depth. We avoid trendy filters that date quickly. Every image is individually retouched with attention to light, color, and mood." },
  { q: "How long until we receive our images?", a: "Preview images are delivered within 48-72 hours. Full gallery delivery is 3-4 weeks for portraits/events and 6-8 weeks for weddings. Rush delivery is available as an add-on." },
  { q: "Do you provide RAW files?", a: "We don't provide RAW files as they represent unfinished work. The fully edited images are your deliverable and represent our complete creative vision." },
];

const MOCK_BOOKINGS = [
  { id: "TMV001", client: "Arjun & Priya Sharma", service: "Wedding", date: "2024-12-15", status: "confirmed", amount: "₹75,000" },
  { id: "TMV002", client: "Rohit Mehra", service: "Corporate Event", date: "2024-11-28", status: "pending", amount: "₹35,000" },
  { id: "TMV003", client: "Kavya Reddy", service: "Fashion Editorial", date: "2024-11-20", status: "completed", amount: "₹45,000" },
  { id: "TMV004", client: "Siddharth & Noor", service: "Pre-Wedding", date: "2024-12-08", status: "confirmed", amount: "₹40,000" },
  { id: "TMV005", client: "Ananya Iyer", service: "Portrait Session", date: "2024-11-15", status: "completed", amount: "₹18,000" },
];

const MOCK_INQUIRIES = [
  { id: 1, name: "Meera Krishnan", email: "meera@email.com", service: "Wedding", date: "2024-11-18", message: "Looking for a photographer for our December wedding in Coorg..." },
  { id: 2, name: "Vikram Nair", email: "vikram@corp.com", service: "Corporate", date: "2024-11-17", message: "Annual conference coverage needed for January..." },
  { id: 3, name: "Pooja Gupta", email: "pooja@brand.com", service: "Fashion", date: "2024-11-16", message: "Lookbook shoot for spring collection..." },
];

// ─── UTILITY HOOKS ─────────────────────────────────────────────────────────────
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".section-reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function useCounter(end, duration = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        setStarted(true);
        let start = 0;
        const step = Math.ceil(end / (duration / 16));
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(start);
        }, 16);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration, started]);

  return [count, ref];
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

const StarRating = ({ rating }) => (
  <div style={{ display: "flex", gap: 3, color: COLORS.gold }}>
    {[1,2,3,4,5].map(i => <Icon.Star key={i} filled={i <= rating} />)}
  </div>
);

const SectionLabel = ({ children }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
    <span className="gold-line" />
    <span className="section-label">{children}</span>
  </div>
);

const Toast = ({ message, show }) => (
  <div className={`toast ${show ? "show" : ""}`}>{message}</div>
);

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ currentPage, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      const el = document.documentElement;
      const pct = (window.scrollY / (el.scrollHeight - el.clientHeight)) * 100;
      setProgress(pct);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Home", "About", "Services", "Portfolio", "Testimonials", "FAQ", "Contact"];

  const navigate = (page) => {
    setPage(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="progress-bar" style={{ width: `${progress}%` }} />

      {/* Desktop Navbar */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 90,
        padding: scrolled ? "16px 48px" : "28px 48px",
        background: scrolled ? "rgba(10,10,10,0.97)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(245,240,235,0.06)" : "none",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        transition: "all 0.4s ease",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Logo */}
        <div
          onClick={() => navigate("Home")}
          style={{ cursor: "pointer", display: "flex", flexDirection: "column", gap: 2 }}
        >
          <div style={{ fontFamily: FONTS.display, fontSize: 16, letterSpacing: "0.1em", color: COLORS.gold, fontWeight: 600 }}>
            THE MAKER VIBES
          </div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 9, letterSpacing: "0.3em", color: "rgba(245,240,235,0.4)", textTransform: "uppercase" }}>
            Photography
          </div>
        </div>

        {/* Desktop Nav */}
        <div style={{ display: "flex", alignItems: "center", gap: 32 }} className="desktop-nav">
          {navItems.map(item => (
            <span
              key={item}
              className={`nav-link ${currentPage === item ? "active" : ""}`}
              onClick={() => navigate(item)}
            >
              {item}
            </span>
          ))}
        </div>

        {/* CTA + Hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button className="btn-primary" onClick={() => navigate("Book")} style={{ display: "none", padding: "10px 20px", fontSize: 11 }}>
            Book Now
          </button>
          <button
            style={{ background: "none", color: COLORS.chalk, display: "flex", padding: 8 }}
            onClick={() => setMobileOpen(true)}
          >
            <Icon.Menu />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        <button
          style={{ position: "absolute", top: 24, right: 24, background: "none", color: COLORS.chalk }}
          onClick={() => setMobileOpen(false)}
        >
          <Icon.X />
        </button>
        <div style={{ marginBottom: 24, textAlign: "center" }}>
          <div style={{ fontFamily: FONTS.display, fontSize: 14, letterSpacing: "0.12em", color: COLORS.gold }}>
            THE MAKER VIBES
          </div>
        </div>
        {navItems.map(item => (
          <span key={item} className="mobile-nav-link" onClick={() => navigate(item)}>{item}</span>
        ))}
        <div style={{ marginTop: 32 }}>
          <button className="btn-primary" onClick={() => navigate("Book")}>
            Book Now <Icon.ArrowRight />
          </button>
        </div>
        <div style={{ display: "flex", gap: 24, marginTop: 32, color: "rgba(245,240,235,0.3)" }}>
          <Icon.Instagram />
          <Icon.Mail />
          <Icon.Phone />
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .desktop-nav { display: flex !important; }
          .btn-primary.hidden-mobile { display: inline-flex !important; }
        }
        @media (max-width: 899px) {
          .desktop-nav { display: none !important; }
          nav { padding-left: 24px !important; padding-right: 24px !important; }
        }
      `}</style>
    </>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({ setPage }) {
  const navigate = (p) => { 
    setPage(p); 
    window.scrollTo({ top: 0, behavior: "instant" }); 
  };

  // Hover effect ke liye simple inline style variables
  const textLinkStyle = { fontSize: 15, color: "rgba(245,240,235,0.5)", cursor: "pointer", textDecoration: "none", transition: "color 0.3s ease" };
  const iconLinkStyle = { color: "rgba(245,240,235,0.4)", transition: "all 0.3s ease", display: "flex", padding: "8px 0" };

  return (
    <footer style={{ background: COLORS.carbon, borderTop: "1px solid rgba(245,240,235,0.06)", padding: "80px 48px 40px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        
        {/* 4 Columns Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 48, marginBottom: 64 }}>
          
          {/* Column 1: Brand & Social Icons */}
          <div>
            <div style={{ fontFamily: FONTS.display, fontSize: 20, color: COLORS.gold, marginBottom: 8, letterSpacing: "0.08em" }}>THE MAKER VIBES</div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 10, letterSpacing: "0.3em", color: "rgba(245,240,235,0.3)", textTransform: "uppercase", marginBottom: 20 }}>Photography</div>
            <p style={{ fontSize: 15, color: "rgba(245,240,235,0.5)", lineHeight: 1.8, marginBottom: 24 }}>
              Crafting visual legacies through the art of photography. Based in India, shooting worldwide.
            </p>
            {/* Clickable Icons */}
            <div style={{ display: "flex", gap: 20 }}>
              <a href="https://instagram.com/themakervibes_photography" target="_blank" rel="noopener noreferrer" style={iconLinkStyle} onMouseEnter={e => e.currentTarget.style.color = COLORS.gold} onMouseLeave={e => e.currentTarget.style.color = "rgba(245,240,235,0.4)"}>
                <Icon.Instagram />
              </a>
              <a href="mailto:themakervibes@gmail.com" style={iconLinkStyle} onMouseEnter={e => e.currentTarget.style.color = COLORS.gold} onMouseLeave={e => e.currentTarget.style.color = "rgba(245,240,235,0.4)"}>
                <Icon.Mail />
              </a>
              <a href="tel:+919876445623" style={iconLinkStyle} onMouseEnter={e => e.currentTarget.style.color = COLORS.gold} onMouseLeave={e => e.currentTarget.style.color = "rgba(245,240,235,0.4)"}>
                <Icon.Phone />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: COLORS.gold, marginBottom: 24 }}>Navigation</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {["Home", "About", "Services", "Portfolio", "Contact"].map(p => (
                <span key={p} onClick={() => navigate(p)} style={textLinkStyle} onMouseEnter={e => e.currentTarget.style.color = COLORS.gold} onMouseLeave={e => e.currentTarget.style.color = "rgba(245,240,235,0.5)"}>
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Column 3: Services (As per your screenshot) */}
          <div>
            <h4 style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: COLORS.gold, marginBottom: 24 }}>Services</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {["Wedding Photography", "Pre-Wedding Shoots", "Fashion & Editorial", "Events & Corporate", "Portrait Sessions"].map(s => (
                <span key={s} onClick={() => navigate("Services")} style={textLinkStyle} onMouseEnter={e => e.currentTarget.style.color = COLORS.gold} onMouseLeave={e => e.currentTarget.style.color = "rgba(245,240,235,0.5)"}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Column 4: Get In Touch (Clickable Links) */}
          <div>
            <h4 style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: COLORS.gold, marginBottom: 24 }}>Get In Touch</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Clickable Email */}
              <a href="mailto:themakervibes@gmail.com" style={{ display: "flex", gap: 12, alignItems: "flex-start", textDecoration: "none" }}>
                <span style={{ color: COLORS.gold }}><Icon.Mail /></span>
                <span style={textLinkStyle} onMouseEnter={e => e.currentTarget.style.color = COLORS.gold} onMouseLeave={e => e.currentTarget.style.color = "rgba(245,240,235,0.5)"}>themakervibes@gmail.com</span>
              </a>
              {/* Clickable Phone */}
              <a href="tel:+919876445623" style={{ display: "flex", gap: 12, alignItems: "flex-start", textDecoration: "none" }}>
                <span style={{ color: COLORS.gold }}><Icon.Phone /></span>
                <span style={textLinkStyle} onMouseEnter={e => e.currentTarget.style.color = COLORS.gold} onMouseLeave={e => e.currentTarget.style.color = "rgba(245,240,235,0.5)"}>+91 98764 45623</span>
              </a>
              {/* Location */}
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ color: COLORS.gold }}><Icon.MapPin /></span>
                <span style={{ fontSize: 15, color: "rgba(245,240,235,0.5)", lineHeight: 1.6 }}>Ludhiana, Punjab<br/>Available Worldwide</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div style={{ borderTop: "1px solid rgba(245,240,235,0.06)", paddingTop: 32, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <p style={{ fontFamily: FONTS.sans, fontSize: 12, color: "rgba(245,240,235,0.3)" }}>© 2026 The Maker Vibes Photography. All rights reserved.</p>
          <p style={{ fontFamily: FONTS.sans, fontSize: 12, color: "rgba(245,240,235,0.3)" }}>Crafted with vision. Built for legacy.</p>
        </div>

      </div>
    </footer>
  );
}

// ─── HOME PAGE ─────────────────────────────────────────────────────────────────
function HomePage({ setPage }) {
  const [count1, ref1] = useCounter(250);
  const [count2, ref2] = useCounter(180);
  const [count3, ref3] = useCounter(8);
  useScrollReveal();

  const navigate = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  // 🚀 CINEMATIC CAROUSEL LOGIC 🚀
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // 🎯 FIXED: Purane names ko portfolio series ke matching paths se replace kar diya hai
  const heroImages = [
    '/images/hero.jpg',        // Image 1: Main background
    '/images/portrait-1.jpg',  // Image 2: Purani 2.jpg ka naya path
    '/images/portrait-2.jpg'   // Image 3: Purani 6.jpg ka naya path
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000); // 4 second fade duration
    return () => clearInterval(timer);
  }, [heroImages.length]);

  return (
    <div>
      {/* 1. HERO SECTION WITH FADING CAROUSEL */}
      <section style={{ height: "100vh", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        
  {/* Carousel Backgrounds */}
{heroImages.map((img, index) => (
  <div 
    key={index}
    style={{ 
      position: "absolute", 
      inset: 0, 
      backgroundImage: `url('${img}')`, 
      backgroundSize: "cover", 
      // 🎯 FIXED: Agar 'hero.jpg' hai toh use upar aur center se align karo taaki phone mein chehre na katein
      backgroundPosition: img.includes('hero.jpg') ? "center 15%" : "center center", 
      opacity: currentSlide === index ? 0.6 : 0, 
      transition: "opacity 1.5s ease-in-out", 
      zIndex: 0
    }} 
  />
))}

        {/* Decorative Grids & Glow */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(200,169,110,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,0.03) 1px, transparent 1px)", backgroundSize: "80px 80px", zIndex: 1 }} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(200,169,110,0.07) 0%, transparent 70%)", zIndex: 1 }} />

        {/* Decorative corners */}
        <svg style={{ position: "absolute", top: 100, left: 48, opacity: 0.3, zIndex: 1 }} width="80" height="80" viewBox="0 0 80 80" fill="none">
          <path d="M0 80V0h80" stroke="#c8a96e" strokeWidth="0.5"/>
        </svg>
        <svg style={{ position: "absolute", bottom: 100, right: 48, opacity: 0.3, zIndex: 1 }} width="80" height="80" viewBox="0 0 80 80" fill="none">
          <path d="M80 0v80H0" stroke="#c8a96e" strokeWidth="0.5"/>
        </svg>

        {/* Refined Hero Content */}
        <div style={{ textAlign: "center", padding: "0 24px", maxWidth: 900, position: "relative", zIndex: 2, marginTop: "60px" }}>
          <div style={{ animation: "fadeIn 1s ease forwards", animationDelay: "0.2s", opacity: 0 }}>
            <span className="section-label" style={{ display: "block", marginBottom: 20 }}>Luxury Photography Studio</span>
          </div>

          <h1 style={{ 
            animation: "fadeUp 1s ease forwards", 
            animationDelay: "0.4s", 
            opacity: 0, 
            fontFamily: FONTS.display, 
            fontSize: "clamp(2rem, 5vw, 4rem)", 
            lineHeight: 1.15, 
            marginBottom: 20, 
            color: COLORS.chalk,
            letterSpacing: "-0.01em"
          }}>
            We Don't Just <span style={{ fontStyle: "italic", color: COLORS.gold }}>Capture</span><br />
            Moments — We <span style={{ fontStyle: "italic" }}>Craft</span> Legacies
          </h1>

          <p style={{ 
            animation: "fadeUp 1s ease forwards", 
            animationDelay: "0.6s", 
            opacity: 0, 
            fontFamily: FONTS.body, 
            fontSize: "clamp(1rem, 1.8vw, 1.25rem)", 
            color: "rgba(245,240,235,0.75)", 
            maxWidth: 600, 
            margin: "0 auto 36px", 
            lineHeight: 1.65 
          }}>
            Award-winning photography with a cinematic eye. Weddings, portraits, fashion & beyond – each story told with purpose and passion.
          </p>

          <div style={{ animation: "fadeUp 1s ease forwards", animationDelay: "0.8s", opacity: 0, display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-primary" onClick={() => navigate("Book")}>
              Book Your Session <Icon.ArrowRight />
            </button>
            <button className="btn-outline" onClick={() => navigate("Portfolio")}>
              View Portfolio <Icon.Camera />
            </button>
          </div>
        </div>
      </section>

      {/* 2. FEATURED WORK PREVIEW */}
      <section style={{ padding: "80px 24px", background: COLORS.carbon }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="section-reveal" style={{ textAlign: "center", marginBottom: 56 }}>
            <SectionLabel>Selected Works</SectionLabel>
            <h2 className="section-title">Stories That Stay</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 2 }}>
            {PORTFOLIO_DATA.slice(0, 3).map((item, i) => (
              <div key={item.id} className="section-reveal portfolio-item" style={{ position: "relative", overflow: "hidden", cursor: "pointer", height: 400 + (i === 1 ? 80 : 0) }}
                onClick={() => navigate("Portfolio")} style={{ animationDelay: `${i * 0.1}s` }}>
                <div style={{ width: "100%", height: "100%", background: item.gradient, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>📸</div>
                    <div style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.2em", color: "rgba(245,240,235,0.4)", textTransform: "uppercase" }}>{item.category}</div>
                  </div>
                </div>
                <div className="portfolio-overlay">
                  <span className="tag" style={{ marginBottom: 8 }}>{item.category}</span>
                  <h3 style={{ fontFamily: FONTS.display, fontSize: 18, color: COLORS.chalk }}>{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
          <div className="section-reveal" style={{ textAlign: "center", marginTop: 48 }}>
            <button className="btn-outline" onClick={() => navigate("Portfolio")}>
              View Full Portfolio <Icon.ArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* 3. STATS (PREMIUM EDITORIAL LOOK) */}
      <section style={{ padding: "100px 24px", background: COLORS.carbon, borderTop: "1px solid rgba(245,240,235,0.03)", borderBottom: "1px solid rgba(245,240,235,0.03)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 32, textAlign: "center" }}>
          {[
            { value: count1, suffix: "+", label: "Stories Told", ref: ref1 },
            { value: count2, suffix: "+", label: "Happy Clients", ref: ref2 },
            { value: count3, suffix: " yrs", label: "Of Excellence", ref: ref3 },
          ].map((stat, i) => (
            <div key={i} ref={stat.ref} className="section-reveal card-hover" style={{ 
              padding: "48px 24px", 
              background: COLORS.obsidian, 
              border: "1px solid rgba(200,169,110,0.1)", 
              position: "relative",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "center"
            }}>
              <div style={{ position: "absolute", top: -15, right: -10, fontSize: 140, fontFamily: FONTS.display, color: "rgba(200,169,110,0.04)", lineHeight: 1, zIndex: 0 }}>
                0{i+1}
              </div>
              <div style={{ position: "relative", zIndex: 1 }}>
                <div className="stat-number" style={{ fontSize: "clamp(3.5rem, 6vw, 4.5rem)", lineHeight: 1, color: COLORS.chalk }}>
                  {stat.value}<span style={{ color: COLORS.gold }}>{stat.suffix}</span>
                </div>
                <div style={{ width: "40px", height: "1px", background: COLORS.gold, margin: "20px auto", opacity: 0.5 }} />
                <div style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.25em", color: "rgba(245,240,235,0.5)", textTransform: "uppercase" }}>
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. SERVICES PREVIEW */}
      <section style={{ padding: "100px 24px", background: COLORS.obsidian }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="section-reveal" style={{ textAlign: "center", marginBottom: 64 }}>
            <SectionLabel>What We Do</SectionLabel>
            <h2 className="section-title">Services Crafted for Every Vision</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 1, background: "rgba(245,240,235,0.04)" }}>
            {SERVICES.slice(0, 4).map((s, i) => (
              <div key={i} className="section-reveal card-hover" style={{ background: COLORS.obsidian, padding: "48px 36px", borderBottom: "1px solid rgba(245,240,235,0.04)", position: "relative" }}>
                {s.tag && <span className="tag" style={{ position: "absolute", top: 24, right: 24 }}>{s.tag}</span>}
                <div style={{ fontSize: 36, marginBottom: 20 }}>{s.icon}</div>
                <h3 style={{ fontFamily: FONTS.display, fontSize: 22, color: COLORS.chalk, marginBottom: 12 }}>{s.title}</h3>
                <p style={{ fontSize: 15, color: "rgba(245,240,235,0.5)", lineHeight: 1.7, marginBottom: 20 }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="section-reveal" style={{ textAlign: "center", marginTop: 48 }}>
            <button className="btn-outline" onClick={() => navigate("Services")}>All Services <Icon.ArrowRight /></button>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIAL PREVIEW */}
      <section style={{ padding: "100px 24px", background: COLORS.carbon }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <div className="section-reveal" style={{ marginBottom: 48 }}>
            <SectionLabel>What Clients Say</SectionLabel>
            <h2 className="section-title">Words That Moved Us</h2>
          </div>
          <div className="section-reveal testimonial-card" style={{ maxWidth: 700, margin: "0 auto 48px" }}>
            <StarRating rating={5} />
            <p style={{ fontFamily: FONTS.body, fontSize: "1.25rem", fontStyle: "italic", color: "rgba(245,240,235,0.8)", lineHeight: 1.8, margin: "24px 0" }}>
              "{TESTIMONIALS[0].text}"
            </p>
            <div>
              <div style={{ fontFamily: FONTS.display, fontSize: 18, color: COLORS.chalk }}>{TESTIMONIALS[0].name}</div>
              <div style={{ fontFamily: FONTS.sans, fontSize: 12, color: "rgba(245,240,235,0.4)", marginTop: 4, letterSpacing: "0.05em" }}>{TESTIMONIALS[0].role}</div>
            </div>
          </div>
          <button className="btn-ghost" onClick={() => navigate("Testimonials")}>Read More Reviews <Icon.ArrowRight /></button>
        </div>
      </section>

      {/* 6. CTA BANNER */}
      <section style={{ padding: "100px 24px", background: "linear-gradient(135deg, #0f0b06, #1a1206, #0a0a0a)", borderTop: "1px solid rgba(200,169,110,0.2)", borderBottom: "1px solid rgba(200,169,110,0.2)", textAlign: "center" }}>
        <div className="section-reveal" style={{ maxWidth: 700, margin: "0 auto" }}>
          <SectionLabel>Start Your Journey</SectionLabel>
          <h2 style={{ fontFamily: FONTS.display, fontSize: "clamp(2rem, 5vw, 3.5rem)", color: COLORS.chalk, lineHeight: 1.2, marginBottom: 24 }}>
            Ready to Create Something <span style={{ fontStyle: "italic", color: COLORS.gold }}>Extraordinary?</span>
          </h2>
          <p style={{ fontSize: 17, color: "rgba(245,240,235,0.55)", lineHeight: 1.8, marginBottom: 48 }}>
            Limited dates available. Inquire today and let's begin crafting your visual legacy.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-primary" onClick={() => navigate("Book")}>
              Book a Session <Icon.Calendar />
            </button>
            <button className="btn-outline" onClick={() => navigate("Contact")}>
              Get in Touch <Icon.Mail />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
// ─── ABOUT PAGE ───────────────────────────────────────────────────────────────
function AboutPage({ setPage }) {
  useScrollReveal();
  const navigate = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <div style={{ paddingTop: 100 }}>
      {/* Hero Section (Cinematic Text + Image Layout) */}
      <section style={{ padding: "80px 24px", background: COLORS.carbon }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div className="section-reveal">
            <SectionLabel>The Maker Vibes</SectionLabel>
            <h1 className="section-title" style={{ marginBottom: 24, lineHeight: 1.2 }}>
              Your Grandest Days,<br />
              <span style={{ fontStyle: "italic", color: COLORS.gold }}>Cinematically Immortalized.</span>
            </h1>
            <p style={{ fontSize: 17, color: "rgba(245,240,235,0.65)", lineHeight: 1.9, marginBottom: 24 }}>
              We don't just document events; we bottle up the raw magic of your biggest days. From the quiet, unscripted glances to the roaring energy of a grand celebration, we capture it all with a bold, cinematic, and editorial eye.
            </p>
            <p style={{ fontSize: 17, color: "rgba(245,240,235,0.65)", lineHeight: 1.9, marginBottom: 40 }}>
              For over 8 years, we’ve been the silent storytellers behind stunning weddings and luxury events. We anticipate the fleeting moments before they happen, ensuring your legacy is preserved in its most breathtaking and authentic form.
            </p>
            <button className="btn-primary" onClick={() => navigate("Book")}>Reserve Your Date <Icon.ArrowRight /></button>
          </div>
          
          <div className="section-reveal" style={{ position: "relative" }}>
            <div style={{
              width: "100%",
              paddingBottom: "120%",
              backgroundImage: "url('/images/about.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "4px"
            }} />
            <div style={{ position: "absolute", top: -20, right: -20, background: COLORS.ash, padding: "24px 32px", border: "1px solid rgba(200,169,110,0.3)" }}>
              <div style={{ fontFamily: FONTS.display, fontSize: 40, color: COLORS.gold, lineHeight: 1 }}>8+</div>
              <div style={{ fontFamily: FONTS.sans, fontSize: 11, color: "rgba(245,240,235,0.5)", letterSpacing: "0.1em", marginTop: 4 }}>YEARS OF VISION</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section (Luxury Premium Look - No Emojis) */}
      <section style={{ padding: "100px 24px", background: COLORS.obsidian }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="section-reveal" style={{ textAlign: "center", marginBottom: 64 }}>
            <SectionLabel>Our Philosophy</SectionLabel>
            <h2 className="section-title">What Drives Us</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 32 }}>
            {[
              { title: "Artistry First", desc: "Every frame is composed with painterly intention. We study light, shadow, and emotion the way a master studies their craft." },
              { title: "Emotional Truth", desc: "We seek the authentic — the tear before the embrace, the laugh that escapes. Real moments outlast posed perfection." },
              { title: "Technical Excellence", desc: "The finest equipment, cutting-edge editing, color science that honors your skin tone. Premium tools for premium results." },
              { title: "Global Vision", desc: "Trained in international photography traditions. Sensitive to cultural nuance. Shooting across India and worldwide." },
            ].map((v, i) => (
              <div key={i} className="section-reveal card-hover" style={{ padding: "48px 32px", background: COLORS.ash, border: "1px solid rgba(245,240,235,0.03)", textAlign: "center" }}>
                <h3 style={{ fontFamily: FONTS.display, fontSize: 22, color: COLORS.chalk, marginBottom: 20 }}>{v.title}</h3>
                <p style={{ fontSize: 15, color: "rgba(245,240,235,0.55)", lineHeight: 1.8 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section (Refined Alignment) */}
      <section style={{ padding: "100px 24px", background: COLORS.carbon }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div className="section-reveal" style={{ textAlign: "center", marginBottom: 64 }}>
            <SectionLabel>Our Journey</SectionLabel>
            <h2 className="section-title">Eight Years of Growth</h2>
          </div>
          {[
            { year: "2016", event: "Founded The Maker Vibes Photography in Punjab, first wedding booking." },
            { year: "2018", event: "Expanded into fashion & editorial. First national magazine feature." },
            { year: "2020", event: "Built remote workflow during pandemic. Pivoted to virtual photography sessions." },
            { year: "2021", event: "Destination wedding coverage in Udaipur — went viral on Instagram." },
            { year: "2023", event: "200+ weddings milestone. Award: Best Wedding Photography Studio — India." },
            { year: "2024", event: "International expansion. Paris, Bali, Maldives. Team of 6 specialists." },
          ].map((item, i) => (
            <div key={i} className="section-reveal" style={{ display: "flex", gap: 32, marginBottom: 40, position: "relative" }}>
              <div style={{ width: 80, flexShrink: 0, textAlign: "right", paddingTop: 2 }}>
                <span style={{ fontFamily: FONTS.display, fontSize: 16, color: COLORS.gold, fontWeight: 600 }}>{item.year}</span>
              </div>
              <div style={{ width: 1, background: "linear-gradient(180deg, rgba(200,169,110,0.6), rgba(200,169,110,0.1))", flexShrink: 0, position: "relative" }}>
                <div style={{ width: 9, height: 9, borderRadius: "50%", background: COLORS.gold, position: "absolute", top: 6, left: -4, boxShadow: "0 0 10px rgba(200,169,110,0.5)" }} />
              </div>
              <div style={{ paddingBottom: 8 }}>
                <p style={{ fontSize: 16, color: "rgba(245,240,235,0.7)", lineHeight: 1.7 }}>{item.event}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ─── SERVICES PAGE ─────────────────────────────────────────────────────────────
// ─── SERVICES PAGE ────────────────────────────────────────────────────────────
function ServicesPage({ setPage }) {
  useScrollReveal();
  const navigate = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <div style={{ paddingTop: 100 }}>
      <section style={{ padding: "80px 24px 100px", background: COLORS.carbon }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          
          {/* Header Section */}
          <div className="section-reveal" style={{ textAlign: "center", marginBottom: 80 }}>
            <SectionLabel>Our Expertise</SectionLabel>
            <h1 className="section-title">Photography Services</h1>
            <p style={{ fontSize: 17, color: "rgba(245,240,235,0.55)", maxWidth: 600, margin: "16px auto 0", lineHeight: 1.8 }}>
              Every assignment is delivered with our signature cinematic approach, tailored to your distinct narrative.
            </p>
          </div>

          {/* Premium Services Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 32 }}>
            {SERVICES.map((s, i) => (
              <div key={i} className="section-reveal card-hover" style={{ 
                background: COLORS.ash, 
                padding: "48px 40px", 
                position: "relative", 
                border: "1px solid rgba(245,240,235,0.03)", 
                display: "flex", 
                flexDirection: "column" 
              }}>
                
                {/* Luxury Numbering (Replaced Emojis) */}
                <div style={{ fontFamily: FONTS.display, fontSize: 40, color: COLORS.gold, opacity: 0.6, marginBottom: 24, lineHeight: 1 }}>
                  0{i + 1}
                </div>
                
                <h2 style={{ fontFamily: FONTS.display, fontSize: 26, color: COLORS.chalk, marginBottom: 16 }}>{s.title}</h2>
                <p style={{ fontSize: 16, color: "rgba(245,240,235,0.55)", lineHeight: 1.8, marginBottom: 32, flexGrow: 1 }}>{s.desc}</p>
                
                {/* Elegant Footer Line & Button */}
                <div style={{ borderTop: "1px solid rgba(200,169,110,0.2)", paddingTop: 24, display: "flex", alignItems: "center" }}>
                  <button 
                    onClick={() => navigate("Book")} 
                    style={{ 
                      background: "transparent", 
                      border: "none", 
                      color: COLORS.gold, 
                      fontFamily: FONTS.sans, 
                      fontSize: 12, 
                      letterSpacing: "0.15em", 
                      textTransform: "uppercase", 
                      display: "flex", 
                      alignItems: "center", 
                      gap: 8, 
                      cursor: "pointer", 
                      fontWeight: 600 
                    }}
                  >
                    Inquire Now <Icon.ArrowRight />
                  </button>
                </div>
                
              </div>
            ))}
          </div>
          
        </div>
      </section>
    </div>
  );
}

// ─── PORTFOLIO PAGE ────────────────────────────────────────────────────────────
function PortfolioPage() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  useScrollReveal();

  const categories = ["All", "Wedding", "Portrait", "Fashion", "Events"];
  const filtered = filter === "All" ? PORTFOLIO_DATA : PORTFOLIO_DATA.filter(p => p.category === filter);

  return (
    <div style={{ paddingTop: 100 }}>
{/* Lightbox */}
{lightbox && (
  <div className="lightbox" onClick={() => setLightbox(null)} style={{ 
    position: "fixed", 
    inset: 0, 
    background: "rgba(10, 10, 10, 0.95)", 
    zIndex: 9999, 
    display: "flex", 
    alignItems: "center", 
    justifyContent: "center",
    backdropFilter: "blur(8px)"
  }}>
    {/* Close Button */}
    <button style={{ 
      position: "absolute", 
      top: 24, 
      right: 24, 
      background: "none", 
      color: COLORS.chalk, 
      fontSize: 32, 
      cursor: "pointer", 
      border: "none",
      zIndex: 10000 
    }} onClick={() => setLightbox(null)}>
      <Icon.X />
    </button>
    
    {/* Main Container */}
    <div style={{ 
      maxWidth: "90vw", 
      maxHeight: "80vh", 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center",
      position: "relative"
    }} onClick={(e) => e.stopPropagation()}>
      
      {/* 🎯 FIXED: Real <img> tag with objectFit contain ensures the entire image is displayed perfectly without any cropping */}
      <img 
        src={lightbox.gradient.match(/url\('(.*?)'\)/)[1]} 
        alt={lightbox.title}
        style={{ 
          maxWidth: "100%", 
          maxHeight: "70vh", 
          objectFit: "contain",
          boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
          borderRadius: "4px"
        }}
      />

      {/* Info Plate below the image */}
      <div style={{ 
        textAlign: "center", 
        marginTop: 16,
        width: "100%"
      }}>
        <div style={{ fontFamily: FONTS.display, fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)", color: COLORS.chalk, letterSpacing: "0.02em" }}>
          {lightbox.title}
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 11, color: COLORS.gold, marginTop: 6, letterSpacing: "0.2em", textTransform: "uppercase" }}>
          {lightbox.category}
        </div>
      </div>

    </div>
  </div>
)}

      <section style={{ padding: "80px 24px 100px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div className="section-reveal" style={{ textAlign: "center", marginBottom: 48 }}>
            <SectionLabel>Our Portfolio</SectionLabel>
            <h1 className="section-title">Visual Stories</h1>
          </div>

          {/* Filters */}
          <div className="section-reveal" style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: 56 }}>
            {categories.map(cat => (
              <button key={cat} className={`tab-btn ${filter === cat ? "active" : ""}`} onClick={() => setFilter(cat)}>
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Gallery */}
          <div className="masonry-grid">
            {filtered.map((item, i) => (
              <div key={item.id} className="masonry-item portfolio-item" style={{ position: "relative", overflow: "hidden", cursor: "pointer" }}
                onClick={() => setLightbox(item)}>
                <div style={{
                  width: "100%",
                  paddingBottom: item.aspect === "tall" ? "140%" : item.aspect === "wide" ? "60%" : "100%",
                  background: item.gradient,
                  position: "relative",
                }}>
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ textAlign: "center" }}>
                      {/* 🎯 FIXED: Camera icon removed from grid items */}
                      <div style={{ fontFamily: FONTS.sans, fontSize: 10, letterSpacing: "0.15em", color: "rgba(245,240,235,0.3)", textTransform: "uppercase" }}>{item.category}</div>
                    </div>
                  </div>
                </div>
                <div className="portfolio-overlay" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 40%, rgba(10,10,10,0.9) 100%)", opacity: 0, transition: "opacity 0.4s ease", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 24 }}>
                  <span className="tag" style={{ marginBottom: 8, alignSelf: "flex-start" }}>{item.category}</span>
                  <h3 style={{ fontFamily: FONTS.display, fontSize: 16, color: COLORS.chalk }}>{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .portfolio-item:hover .portfolio-overlay { opacity: 1 !important; }
        .portfolio-item:hover div:first-child { transform: scale(1.03); transition: transform 0.6s ease; }
      `}</style>
    </div>
  );
}

// ─── PACKAGES PAGE ─────────────────────────────────────────────────────────────
function PackagesPage({ setPage }) {
  useScrollReveal();
  const navigate = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <div style={{ paddingTop: 100 }}>
      <section style={{ padding: "80px 24px 100px", background: COLORS.carbon }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="section-reveal" style={{ textAlign: "center", marginBottom: 80 }}>
            <SectionLabel>Investment</SectionLabel>
            <h1 className="section-title">Choose Your Experience</h1>
            <p style={{ fontSize: 17, color: "rgba(245,240,235,0.55)", maxWidth: 580, margin: "16px auto 0", lineHeight: 1.8 }}>
              Transparent pricing. No hidden fees. Every package delivers our full artistic commitment.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {PACKAGES.map((pkg, i) => (
              <div key={i} className={`section-reveal package-card ${pkg.featured ? "featured" : ""}`} style={{ position: "relative" }}>
                {pkg.featured && (
                  <div style={{ position: "absolute", top: -1, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(90deg, var(--gold), var(--gold-dark))", color: COLORS.obsidian, fontFamily: FONTS.sans, fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", padding: "6px 20px", fontWeight: 600 }}>
                    Most Popular
                  </div>
                )}
                <div style={{ marginTop: pkg.featured ? 16 : 0, marginBottom: 8 }}>
                  <span className="section-label">{pkg.name}</span>
                </div>
                <div style={{ fontFamily: FONTS.display, fontSize: "clamp(2rem, 4vw, 3rem)", color: pkg.featured ? COLORS.gold : COLORS.chalk, lineHeight: 1, marginBottom: 8 }}>
                  {pkg.price}
                </div>
                <p style={{ fontFamily: FONTS.sans, fontSize: 13, color: "rgba(245,240,235,0.45)", marginBottom: 32, letterSpacing: "0.05em" }}>{pkg.desc}</p>

                <div style={{ borderTop: "1px solid rgba(245,240,235,0.08)", paddingTop: 32, marginBottom: 40 }}>
                  {pkg.features.map((f, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                      <span style={{ color: COLORS.gold, flexShrink: 0 }}><Icon.Check /></span>
                      <span style={{ fontSize: 15, color: "rgba(245,240,235,0.7)" }}>{f}</span>
                    </div>
                  ))}
                </div>

                <button className={pkg.featured ? "btn-primary" : "btn-outline"} onClick={() => navigate("Book")} style={{ width: "100%", justifyContent: "center" }}>
                  Book This Package <Icon.ArrowRight />
                </button>
              </div>
            ))}
          </div>

          <div className="section-reveal" style={{ marginTop: 64, background: COLORS.ash, border: "1px solid rgba(200,169,110,0.2)", padding: "40px", textAlign: "center" }}>
            <h3 style={{ fontFamily: FONTS.display, fontSize: 24, color: COLORS.chalk, marginBottom: 12 }}>Need Something Custom?</h3>
            <p style={{ fontSize: 16, color: "rgba(245,240,235,0.55)", marginBottom: 28 }}>Every project is unique. Let's build a package around your specific vision and budget.</p>
            <button className="btn-ghost" onClick={() => navigate("Contact")}>Request Custom Quote <Icon.ArrowRight /></button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── TESTIMONIALS PAGE ────────────────────────────────────────────────────────
function TestimonialsPage() {
  useScrollReveal();
  return (
    <div style={{ paddingTop: 100 }}>
      <section style={{ padding: "80px 24px 100px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="section-reveal" style={{ textAlign: "center", marginBottom: 80 }}>
            <SectionLabel>Client Love</SectionLabel>
            <h1 className="section-title">Words That Move Us</h1>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 32 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={t.id} className="section-reveal testimonial-card">
                <StarRating rating={t.rating} />
                <p style={{ fontFamily: FONTS.body, fontSize: "1.1rem", fontStyle: "italic", color: "rgba(245,240,235,0.75)", lineHeight: 1.9, margin: "24px 0" }}>
                  "{t.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 44, height: 44, background: "linear-gradient(135deg, var(--gold-dark), var(--gold))", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTS.sans, fontSize: 13, fontWeight: 600, color: COLORS.obsidian }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontFamily: FONTS.display, fontSize: 17, color: COLORS.chalk }}>{t.name}</div>
                    <div style={{ fontFamily: FONTS.sans, fontSize: 12, color: "rgba(245,240,235,0.4)", marginTop: 2 }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Google reviews trust badge */}
          <div className="section-reveal" style={{ marginTop: 64, display: "flex", justifyContent: "center", gap: 48, flexWrap: "wrap" }}>
            {[{ label: "Google Reviews", value: "4.9/5", count: "87 reviews" }, { label: "WeddingWire", value: "5.0/5", count: "64 reviews" }, { label: "Instagram", value: "7K+", count: "followers" }].map((r, i) => (
              <div key={i} style={{ textAlign: "center", padding: "24px 32px", background: COLORS.ash, border: "1px solid rgba(245,240,235,0.06)" }}>
                <div style={{ fontFamily: FONTS.display, fontSize: 28, color: COLORS.gold }}>{r.value}</div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 11, color: COLORS.gold, letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 4 }}>{r.label}</div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 12, color: "rgba(245,240,235,0.35)", marginTop: 4 }}>{r.count}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── FAQ PAGE ─────────────────────────────────────────────────────────────────
function FAQPage() {
  const [open, setOpen] = useState(null);
  useScrollReveal();

  return (
    <div style={{ paddingTop: 100 }}>
      <section style={{ padding: "80px 24px 100px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div className="section-reveal" style={{ textAlign: "center", marginBottom: 64 }}>
            <SectionLabel>Common Questions</SectionLabel>
            <h1 className="section-title">Frequently Asked</h1>
          </div>

          {FAQS.map((faq, i) => (
            <div key={i} className="section-reveal faq-item">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "28px 0", background: "none", color: COLORS.chalk, textAlign: "left" }}
              >
                <span style={{ fontFamily: FONTS.display, fontSize: 19, lineHeight: 1.4, paddingRight: 24 }}>{faq.q}</span>
                <span style={{ color: COLORS.gold, flexShrink: 0, transform: open === i ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.3s ease" }}>
                  <Icon.ChevronDown />
                </span>
              </button>
              <div style={{
                maxHeight: open === i ? "400px" : 0,
                overflow: "hidden",
                transition: "max-height 0.4s ease",
              }}>
                <p style={{ padding: "0 0 28px", fontSize: 16, color: "rgba(245,240,235,0.6)", lineHeight: 1.9 }}>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  useScrollReveal();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    
    // Naya Web3Forms API Call
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "21898648-0b8b-458a-b278-3ed78a297d27", // ACCESS key exactly same rakha hai
          subject: `New Contact Inquiry from ${form.name}`,
          name: form.name,
          email: form.email,
          phone: form.phone || "Not provided",
          message: form.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSent(true);
        setForm({ name: "", email: "", phone: "", message: "" });
        setTimeout(() => setSent(false), 4000);
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  return (
    <div style={{ paddingTop: 100 }}>
      <Toast message="✓ Message sent! We'll be in touch within 24 hours." show={sent} />
      <section style={{ padding: "80px 24px 100px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 80, alignItems: "start" }}>
          {/* Info */}
          <div className="section-reveal">
            <SectionLabel>Reach Out</SectionLabel>
            <h1 className="section-title" style={{ marginBottom: 32 }}>Let's Create Something Beautiful Together</h1>
            <p style={{ fontSize: 17, color: "rgba(245,240,235,0.6)", lineHeight: 1.9, marginBottom: 48 }}>
              Whether you have a specific vision or need creative direction — we're here. Every great project begins with a conversation.
            </p>

            {/* Clickable Email */}
            <a href="mailto:themakervibes@gmail.com" style={{ display: "flex", gap: 20, marginBottom: 28, textDecoration: "none" }}>
              <span style={{ color: COLORS.gold, marginTop: 2 }}><Icon.Mail /></span>
              <div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 11, color: "rgba(245,240,235,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Email</div>
                <div style={{ fontSize: 16, color: COLORS.chalk }}>themakervibes@gmail.com</div>
              </div>
            </a>

            {/* Clickable Phone / WhatsApp */}
            <a href="tel:+919876445623" style={{ display: "flex", gap: 20, marginBottom: 28, textDecoration: "none" }}>
              <span style={{ color: COLORS.gold, marginTop: 2 }}><Icon.Phone /></span>
              <div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 11, color: "rgba(245,240,235,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Phone / WhatsApp</div>
                <div style={{ fontSize: 16, color: COLORS.chalk }}>+91 98764 45623</div>
              </div>
            </a>

            {/* Studio Location (Non-clickable just info) */}
            <div style={{ display: "flex", gap: 20, marginBottom: 28 }}>
              <span style={{ color: COLORS.gold, marginTop: 2 }}><Icon.MapPin /></span>
              <div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 11, color: "rgba(245,240,235,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Studio</div>
                <div style={{ fontSize: 16, color: COLORS.chalk }}>Ludhiana, Punjab, India</div>
              </div>
            </div>

            {/* Clickable Instagram */}
            <a href="https://instagram.com/themakervibes_photography" target="_blank" rel="noopener noreferrer" style={{ display: "flex", gap: 20, marginBottom: 28, textDecoration: "none" }}>
              <span style={{ color: COLORS.gold, marginTop: 2 }}><Icon.Instagram /></span>
              <div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 11, color: "rgba(245,240,235,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Instagram</div>
                <div style={{ fontSize: 16, color: COLORS.chalk }}>themakervibes_photography</div>
              </div>
            </a>

            {/* WhatsApp Pre-filled Button (Premium Look) */}
            <a
              href="https://wa.me/919876445623?text=Hi%20The%20Maker%20Vibes!%20I%20would%20like%20to%20inquire%20about%20a%20photography%20session."
              target="_blank" 
              rel="noopener noreferrer"
              style={{ 
                display: "inline-flex", 
                alignItems: "center", 
                gap: "10px", 
                marginTop: "32px", 
                padding: "14px 32px", 
                background: "transparent", 
                color: "#c8a96e", 
                border: "1px solid rgba(200,169,110,0.5)", 
                fontFamily: FONTS.sans, 
                fontSize: "13px", 
                letterSpacing: "0.12em", 
                fontWeight: 600, 
                textTransform: "uppercase",
                textDecoration: "none",
                whiteSpace: "nowrap", 
                transition: "all 0.3s ease" 
              }}
              onMouseEnter={(e) => { 
                e.currentTarget.style.background = "rgba(200,169,110,0.1)"; 
                e.currentTarget.style.transform = "translateY(-2px)"; 
              }}
              onMouseLeave={(e) => { 
                e.currentTarget.style.background = "transparent"; 
                e.currentTarget.style.transform = "translateY(0)"; 
              }}
            >
              <Icon.WhatsApp /> CHAT ON WHATSAPP
            </a>
          </div>

          {/* Form */}
          <div className="section-reveal">
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <label style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.12em", color: "rgba(245,240,235,0.45)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Name *</label>
                  <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your name" required />
                </div>
                <div>
                  <label style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.12em", color: "rgba(245,240,235,0.45)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Email *</label>
                  <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="your@email.com" required />
                </div>
              </div>
              <div>
                <label style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.12em", color: "rgba(245,240,235,0.45)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Phone</label>
                <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+91 00000 00000" />
              </div>
              <div>
                <label style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.12em", color: "rgba(245,240,235,0.45)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Message *</label>
                <textarea rows={6} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Tell us about your project, event date, location..." required />
              </div>
              <button className="btn-primary" type="submit" style={{ justifyContent: "center" }}>
                Send Message <Icon.Send />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
// ─── BOOKING PAGE ─────────────────────────────────────────────────────────────
function BookingPage() {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState({
    service: "", date: "", budget: "", name: "", email: "", phone: "", notes: "", location: ""
  });
  const [submitted, setSubmitted] = useState(false);
  useScrollReveal();

  const handleSubmit = async () => {
    if (!booking.service || !booking.date || !booking.name || !booking.email) return;

    // Naya Web3Forms API Call
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "21898648-0b8b-458a-b278-3ed78a297d27", // YOUR ACCESS KEY
          subject: `New Photography Booking Request - ${booking.service}`,
          Client_Name: booking.name,
          Client_Email: booking.email,
          Client_Phone: booking.phone || "Not provided",
          Service: booking.service,
          Event_Date: booking.date,
          Location: booking.location || "Not specified",
          Budget: booking.budget || "To discuss",
          Additional_Notes: booking.notes || "None",
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
      }
    } catch (error) {
      console.error("Error sending booking:", error);
    }
  };

  const steps = ["Service", "Details", "Contact", "Confirm"];

  if (submitted) {
    return (
      <div style={{ paddingTop: 100, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "120px 24px" }}>
        <div style={{ textAlign: "center", maxWidth: 560 }}>
          <div style={{ width: 80, height: 80, background: "rgba(200,169,110,0.15)", border: "1px solid rgba(200,169,110,0.4)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 32px", color: COLORS.gold }}>
            <Icon.Check />
          </div>
          <h2 style={{ fontFamily: FONTS.display, fontSize: "clamp(2rem, 4vw, 3rem)", color: COLORS.chalk, marginBottom: 16 }}>
            Booking Received!
          </h2>
          <p style={{ fontSize: 17, color: "rgba(245,240,235,0.6)", lineHeight: 1.9, marginBottom: 8 }}>
            Thank you, <strong style={{ color: COLORS.gold }}>{booking.name}</strong>. Your inquiry for{" "}
            <strong style={{ color: COLORS.chalk }}>{booking.service}</strong> on{" "}
            <strong style={{ color: COLORS.chalk }}>{booking.date}</strong> has been submitted.
          </p>
          <p style={{ fontSize: 16, color: "rgba(245,240,235,0.5)", lineHeight: 1.8, marginBottom: 40 }}>
            We'll review your details and reach out within 24-48 hours to confirm availability and discuss your vision.
          </p>
          <div style={{ background: COLORS.ash, border: "1px solid rgba(200,169,110,0.2)", padding: 32, marginBottom: 40, textAlign: "left" }}>
            <h4 style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: COLORS.gold, marginBottom: 20 }}>Booking Summary</h4>
            {[["Service", booking.service], ["Date", booking.date], ["Location", booking.location || "TBD"], ["Budget", booking.budget || "To discuss"]].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", paddingBottom: 12, marginBottom: 12, borderBottom: "1px solid rgba(245,240,235,0.06)", fontSize: 15 }}>
                <span style={{ color: "rgba(245,240,235,0.45)", fontFamily: FONTS.sans, fontSize: 12 }}>{k}</span>
                <span style={{ color: COLORS.chalk }}>{v}</span>
              </div>
            ))}
          </div>
          <button className="btn-outline" onClick={() => { setSubmitted(false); setStep(1); setBooking({ service: "", date: "", budget: "", name: "", email: "", phone: "", notes: "", location: "" }); }}>
            New Booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: 100 }}>
      <section style={{ padding: "80px 24px 100px" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <SectionLabel>Reserve Your Date</SectionLabel>
            <h1 className="section-title">Book a Session</h1>
          </div>

          {/* Step indicator */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 60, gap: 0 }}>
            {steps.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <div style={{
                    width: 36, height: 36,
                    background: i + 1 <= step ? "linear-gradient(135deg, var(--gold), var(--gold-dark))" : COLORS.smoke,
                    border: i + 1 === step ? "none" : "1px solid rgba(245,240,235,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: FONTS.sans, fontSize: 12, fontWeight: 600,
                    color: i + 1 <= step ? COLORS.obsidian : "rgba(245,240,235,0.3)",
                    transition: "all 0.3s ease",
                  }}>
                    {i + 1 < step ? <Icon.Check /> : i + 1}
                  </div>
                  <span style={{ fontFamily: FONTS.sans, fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: i + 1 === step ? COLORS.gold : "rgba(245,240,235,0.3)" }}>{s}</span>
                </div>
                {i < steps.length - 1 && (
                  <div style={{ width: 60, height: 1, background: i + 1 < step ? COLORS.gold : "rgba(245,240,235,0.1)", margin: "0 8px", marginBottom: 24, transition: "background 0.3s" }} />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Service */}
          {step === 1 && (
            <div>
              <h3 style={{ fontFamily: FONTS.display, fontSize: 22, color: COLORS.chalk, marginBottom: 28 }}>Which service are you interested in?</h3>
              <div style={{ display: "grid", gap: 12 }}>
                {SERVICES.map((s, i) => (
                  <button key={i} onClick={() => setBooking({...booking, service: s.title})}
                    style={{ display: "flex", alignItems: "center", gap: 20, padding: "20px 24px", background: booking.service === s.title ? "rgba(200,169,110,0.1)" : COLORS.ash,
                      border: `1px solid ${booking.service === s.title ? "rgba(200,169,110,0.5)" : "rgba(245,240,235,0.06)"}`,
                      color: COLORS.chalk, textAlign: "left", transition: "all 0.3s ease", cursor: "pointer" }}>
                    <span style={{ fontSize: 28, flexShrink: 0 }}>{s.icon}</span>
                    <div>
                      <div style={{ fontFamily: FONTS.display, fontSize: 17, marginBottom: 2 }}>{s.title}</div>
                      
                    </div>
                    {booking.service === s.title && <span style={{ marginLeft: "auto", color: COLORS.gold }}><Icon.Check /></span>}
                  </button>
                ))}
              </div>
              <div style={{ marginTop: 32, display: "flex", justifyContent: "flex-end" }}>
                <button className="btn-primary" onClick={() => booking.service && setStep(2)} style={{ opacity: booking.service ? 1 : 0.4 }}>
                  Continue <Icon.ArrowRight />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Date & Details */}
          {step === 2 && (
            <div>
              <h3 style={{ fontFamily: FONTS.display, fontSize: 22, color: COLORS.chalk, marginBottom: 28 }}>When & where?</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div>
                  <label style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.12em", color: "rgba(245,240,235,0.45)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Preferred Date *</label>
                  <input type="date" value={booking.date} onChange={e => setBooking({...booking, date: e.target.value})} required />
                </div>
                <div>
                  <label style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.12em", color: "rgba(245,240,235,0.45)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Location / Venue</label>
                  <input value={booking.location} onChange={e => setBooking({...booking, location: e.target.value})} placeholder="City, venue or destination" />
                </div>
                <div>
                  <label style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.12em", color: "rgba(245,240,235,0.45)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Budget Range</label>
                  <select value={booking.budget} onChange={e => setBooking({...booking, budget: e.target.value})}>
                    <option value="">Select your budget</option>
                    <option>₹25,000 – ₹50,000</option>
                    <option>₹50,000 – ₹1,00,000</option>
                    <option>₹1,00,000 – ₹2,00,000</option>
                    <option>₹2,00,000+</option>
                    <option>Let's discuss</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.12em", color: "rgba(245,240,235,0.45)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Additional Notes</label>
                  <textarea rows={4} value={booking.notes} onChange={e => setBooking({...booking, notes: e.target.value})} placeholder="Tell us about your vision, special requirements, references..." />
                </div>
              </div>
              <div style={{ marginTop: 32, display: "flex", gap: 12, justifyContent: "space-between" }}>
                <button className="btn-outline" onClick={() => setStep(1)}><Icon.ArrowLeft /> Back</button>
                <button className="btn-primary" onClick={() => booking.date && setStep(3)} style={{ opacity: booking.date ? 1 : 0.4 }}>Continue <Icon.ArrowRight /></button>
              </div>
            </div>
          )}

          {/* Step 3: Contact */}
          {step === 3 && (
            <div>
              <h3 style={{ fontFamily: FONTS.display, fontSize: 22, color: COLORS.chalk, marginBottom: 28 }}>Your contact details</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div>
                  <label style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.12em", color: "rgba(245,240,235,0.45)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Full Name *</label>
                  <input value={booking.name} onChange={e => setBooking({...booking, name: e.target.value})} placeholder="Your full name" required />
                </div>
                <div>
                  <label style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.12em", color: "rgba(245,240,235,0.45)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Email Address *</label>
                  <input type="email" value={booking.email} onChange={e => setBooking({...booking, email: e.target.value})} placeholder="your@email.com" required />
                </div>
                <div>
                  <label style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.12em", color: "rgba(245,240,235,0.45)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>WhatsApp / Phone</label>
                  <input value={booking.phone} onChange={e => setBooking({...booking, phone: e.target.value})} placeholder="+91 00000 00000" />
                </div>
              </div>
              <div style={{ marginTop: 32, display: "flex", gap: 12, justifyContent: "space-between" }}>
                <button className="btn-outline" onClick={() => setStep(2)}><Icon.ArrowLeft /> Back</button>
                <button className="btn-primary" onClick={() => (booking.name && booking.email) && setStep(4)} style={{ opacity: booking.name && booking.email ? 1 : 0.4 }}>Review <Icon.ArrowRight /></button>
              </div>
            </div>
          )}

          {/* Step 4: Confirm */}
          {step === 4 && (
            <div>
              <h3 style={{ fontFamily: FONTS.display, fontSize: 22, color: COLORS.chalk, marginBottom: 28 }}>Review & Submit</h3>
              <div style={{ background: COLORS.ash, border: "1px solid rgba(245,240,235,0.06)", padding: 32, marginBottom: 32 }}>
                {[
                  ["Service", booking.service],
                  ["Date", booking.date],
                  ["Location", booking.location || "Not specified"],
                  ["Budget", booking.budget || "To discuss"],
                  ["Name", booking.name],
                  ["Email", booking.email],
                  ["Phone", booking.phone || "Not provided"],
                  ["Notes", booking.notes || "None"],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "14px 0", borderBottom: "1px solid rgba(245,240,235,0.05)", gap: 16 }}>
                    <span style={{ fontFamily: FONTS.sans, fontSize: 11, color: "rgba(245,240,235,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", flexShrink: 0 }}>{k}</span>
                    <span style={{ fontSize: 15, color: COLORS.chalk, textAlign: "right" }}>{v}</span>
                  </div>
                ))}
              </div>
              <p style={{ fontFamily: FONTS.sans, fontSize: 13, color: "rgba(245,240,235,0.4)", lineHeight: 1.7, marginBottom: 28 }}>
                By submitting, you agree that this is an inquiry, not a confirmed booking. We'll contact you within 24-48 hours to confirm availability and next steps.
              </p>
              <div style={{ display: "flex", gap: 12, justifyContent: "space-between" }}>
                <button className="btn-outline" onClick={() => setStep(3)}><Icon.ArrowLeft /> Back</button>
                <button className="btn-primary" onClick={handleSubmit}>Submit Inquiry <Icon.Send /></button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

// ─── ADMIN LOGIN ──────────────────────────────────────────────────────────────
function AdminLogin({ onLogin }) {
  const [creds, setCreds] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!creds.email || !creds.password) { setError("Please fill all fields"); return; }
    setLoading(true);
    setTimeout(() => {
      if (creds.email === "admin@makervibes.in" && creds.password === "TMV@2024") {
        onLogin();
      } else {
        setError("Invalid credentials. Try: admin@makervibes.in / TMV@2024");
      }
      setLoading(false);
    }, 1200);
  };

  return (
    <div style={{ minHeight: "100vh", background: COLORS.carbon, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontFamily: FONTS.display, fontSize: 20, color: COLORS.gold, letterSpacing: "0.1em", marginBottom: 4 }}>THE MAKER VIBES</div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 10, letterSpacing: "0.3em", color: "rgba(245,240,235,0.3)", textTransform: "uppercase" }}>Admin Panel</div>
        </div>

        <div style={{ background: COLORS.ash, border: "1px solid rgba(245,240,235,0.06)", padding: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32, color: COLORS.gold }}>
            <Icon.Lock />
            <span style={{ fontFamily: FONTS.sans, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase" }}>Secure Login</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <label style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.12em", color: "rgba(245,240,235,0.45)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Email</label>
              <input type="email" value={creds.email} onChange={e => setCreds({...creds, email: e.target.value})} placeholder="admin@makervibes.in" />
            </div>
            <div>
              <label style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.12em", color: "rgba(245,240,235,0.45)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Password</label>
              <input type="password" value={creds.password} onChange={e => setCreds({...creds, password: e.target.value})} placeholder="••••••••"
                onKeyDown={e => e.key === "Enter" && handleLogin()} />
            </div>
            {error && <p style={{ fontFamily: FONTS.sans, fontSize: 13, color: COLORS.rose }}>{error}</p>}
            <button className="btn-primary" onClick={handleLogin} style={{ justifyContent: "center", marginTop: 8, opacity: loading ? 0.7 : 1 }}>
              {loading ? <span className="animate-spin" style={{ display: "inline-block" }}>◌</span> : null}
              {loading ? " Authenticating..." : "Sign In"}
            </button>
          </div>
        </div>
        <p style={{ textAlign: "center", fontFamily: FONTS.sans, fontSize: 12, color: "rgba(245,240,235,0.25)", marginTop: 24 }}>
          Demo: admin@makervibes.in / TMV@2024
        </p>
      </div>
    </div>
  );
}

// ─── ADMIN DASHBOARD ──────────────────────────────────────────────────────────
function AdminDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [bookings, setBookings] = useState(MOCK_BOOKINGS);
  const [inquiries] = useState(MOCK_INQUIRIES);

  const stats = [
    { label: "Total Bookings", value: "47", trend: "+12%", icon: <Icon.Calendar />, color: COLORS.gold },
    { label: "Active Inquiries", value: "8", trend: "+3 today", icon: <Icon.FileText />, color: "#8a9e8c" },
    { label: "Revenue (Nov)", value: "₹2.3L", trend: "+18%", icon: <Icon.TrendingUp />, color: COLORS.rose },
    { label: "Completion Rate", value: "94%", trend: "+2%", icon: <Icon.Award />, color: "#c8a96e" },
  ];

  const sidebarItems = [
    { id: "overview", label: "Overview", icon: <Icon.Dashboard /> },
    { id: "bookings", label: "Bookings", icon: <Icon.Calendar /> },
    { id: "inquiries", label: "Inquiries", icon: <Icon.FileText /> },
    { id: "portfolio", label: "Portfolio", icon: <Icon.Image /> },
    { id: "clients", label: "Clients", icon: <Icon.Users /> },
    { id: "settings", label: "Settings", icon: <Icon.Settings /> },
  ];

  const updateStatus = (id, status) => {
    setBookings(prev => prev.map(b => b.id === id ? {...b, status} : b));
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: COLORS.obsidian, fontFamily: FONTS.sans }}>
      {/* Sidebar */}
      <div style={{ width: 240, background: COLORS.carbon, borderRight: "1px solid rgba(245,240,235,0.06)", display: "flex", flexDirection: "column", position: "fixed", top: 0, left: 0, height: "100vh", zIndex: 50 }}>
        <div style={{ padding: "32px 24px 24px", borderBottom: "1px solid rgba(245,240,235,0.06)" }}>
          <div style={{ fontFamily: FONTS.display, fontSize: 14, color: COLORS.gold, letterSpacing: "0.1em" }}>THE MAKER VIBES</div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 9, color: "rgba(245,240,235,0.3)", letterSpacing: "0.2em", marginTop: 2 }}>ADMIN PANEL</div>
        </div>

        <nav style={{ flex: 1, padding: "20px 12px" }}>
          {sidebarItems.map(item => (
            <button key={item.id} onClick={() => setActiveTab(item.id)}
              style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: activeTab === item.id ? "rgba(200,169,110,0.1)" : "transparent",
                border: "none", borderLeft: `2px solid ${activeTab === item.id ? COLORS.gold : "transparent"}`,
                color: activeTab === item.id ? COLORS.gold : "rgba(245,240,235,0.45)", fontSize: 13, letterSpacing: "0.04em",
                cursor: "pointer", transition: "all 0.3s ease", marginBottom: 4, textAlign: "left" }}>
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div style={{ padding: "16px 12px", borderTop: "1px solid rgba(245,240,235,0.06)" }}>
          <button onClick={onLogout}
            style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "12px 16px",
              background: "transparent", border: "none", color: "rgba(245,240,235,0.35)", fontSize: 13, cursor: "pointer",
              transition: "color 0.3s", letterSpacing: "0.04em" }}
            onMouseEnter={e => e.currentTarget.style.color = COLORS.rose}
            onMouseLeave={e => e.currentTarget.style.color = "rgba(245,240,235,0.35)"}>
            <Icon.LogOut /> Sign Out
          </button>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, marginLeft: 240, padding: 32, overflowX: "hidden" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
          <div>
            <h1 style={{ fontFamily: FONTS.display, fontSize: 28, color: COLORS.chalk, marginBottom: 4 }}>
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h1>
            <p style={{ fontSize: 13, color: "rgba(245,240,235,0.35)" }}>Sunday, 17 May 2026</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, var(--gold), var(--gold-dark))", display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.obsidian }}>
              <Icon.User />
            </div>
            <div>
              <div style={{ fontSize: 13, color: COLORS.chalk }}>Admin User</div>
              <div style={{ fontSize: 11, color: "rgba(245,240,235,0.35)" }}>admin@makervibes.in</div>
            </div>
          </div>
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <>
            {/* Stat cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20, marginBottom: 40 }}>
              {stats.map((s, i) => (
                <div key={i} className="admin-card" style={{ borderLeft: `2px solid ${s.color}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                    <span style={{ color: s.color }}>{s.icon}</span>
                    <span style={{ background: "rgba(138,158,140,0.1)", color: "#8a9e8c", fontFamily: FONTS.sans, fontSize: 10, padding: "3px 8px", letterSpacing: "0.05em" }}>{s.trend}</span>
                  </div>
                  <div style={{ fontFamily: FONTS.display, fontSize: 32, color: COLORS.chalk, lineHeight: 1, marginBottom: 6 }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: "rgba(245,240,235,0.4)", letterSpacing: "0.05em" }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Recent bookings */}
            <div className="admin-card" style={{ marginBottom: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <h3 style={{ fontFamily: FONTS.display, fontSize: 20, color: COLORS.chalk }}>Recent Bookings</h3>
                <button className="btn-ghost" onClick={() => setActiveTab("bookings")}>View All <Icon.ArrowRight /></button>
              </div>
              <div style={{ overflowX: "auto" }}>
                <table>
                  <thead>
                    <tr>
                      <th>ID</th><th>Client</th><th>Service</th><th>Date</th><th>Status</th><th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.slice(0, 4).map(b => (
                      <tr key={b.id}>
                        <td style={{ fontFamily: FONTS.mono, fontSize: 12, color: COLORS.gold }}>{b.id}</td>
                        <td style={{ color: COLORS.chalk }}>{b.client}</td>
                        <td>{b.service}</td>
                        <td>{b.date}</td>
                        <td><span className={`status-badge status-${b.status}`}>{b.status}</span></td>
                        <td style={{ color: COLORS.gold }}>{b.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick stats bar */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <div className="admin-card">
                <h4 style={{ fontFamily: FONTS.display, fontSize: 18, color: COLORS.chalk, marginBottom: 20 }}>Services Breakdown</h4>
                {[["Wedding", 60], ["Pre-Wedding", 20], ["Events", 12], ["Portrait", 8]].map(([name, pct]) => (
                  <div key={name} style={{ marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 13 }}>
                      <span style={{ color: "rgba(245,240,235,0.6)" }}>{name}</span>
                      <span style={{ color: COLORS.gold }}>{pct}%</span>
                    </div>
                    <div style={{ height: 3, background: "rgba(245,240,235,0.06)" }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg, var(--gold-dark), var(--gold))", transition: "width 1s ease" }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="admin-card">
                <h4 style={{ fontFamily: FONTS.display, fontSize: 18, color: COLORS.chalk, marginBottom: 20 }}>Recent Inquiries</h4>
                {inquiries.map(inq => (
                  <div key={inq.id} style={{ paddingBottom: 16, marginBottom: 16, borderBottom: "1px solid rgba(245,240,235,0.05)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontSize: 14, color: COLORS.chalk }}>{inq.name}</span>
                      <span className="tag">{inq.service}</span>
                    </div>
                    <div style={{ fontSize: 12, color: "rgba(245,240,235,0.4)" }}>{inq.email} · {inq.date}</div>
                    <div style={{ fontSize: 13, color: "rgba(245,240,235,0.5)", marginTop: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{inq.message}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* BOOKINGS TAB */}
        {activeTab === "bookings" && (
          <div className="admin-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
              <h2 style={{ fontFamily: FONTS.display, fontSize: 24, color: COLORS.chalk }}>All Bookings</h2>
              <button className="btn-ghost"><Icon.Plus /> Add Booking</button>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table>
                <thead>
                  <tr><th>ID</th><th>Client</th><th>Service</th><th>Date</th><th>Status</th><th>Amount</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.id}>
                      <td style={{ fontFamily: FONTS.mono, fontSize: 12, color: COLORS.gold }}>{b.id}</td>
                      <td style={{ color: COLORS.chalk }}>{b.client}</td>
                      <td>{b.service}</td>
                      <td>{b.date}</td>
                      <td>
                        <select
                          value={b.status}
                          onChange={e => updateStatus(b.id, e.target.value)}
                          style={{ background: "transparent", border: "none", padding: "2px 0", fontSize: 13, cursor: "pointer", color: b.status === "confirmed" ? "#8a9e8c" : b.status === "pending" ? COLORS.gold : b.status === "completed" ? COLORS.chalk : COLORS.rose }}
                        >
                          <option value="pending">pending</option>
                          <option value="confirmed">confirmed</option>
                          <option value="completed">completed</option>
                          <option value="cancelled">cancelled</option>
                        </select>
                      </td>
                      <td style={{ color: COLORS.gold }}>{b.amount}</td>
                      <td>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button style={{ background: "none", color: "rgba(245,240,235,0.4)", padding: 6, transition: "color 0.2s" }}
                            onMouseEnter={e => e.currentTarget.style.color = COLORS.gold}
                            onMouseLeave={e => e.currentTarget.style.color = "rgba(245,240,235,0.4)"}><Icon.Eye /></button>
                          <button style={{ background: "none", color: "rgba(245,240,235,0.4)", padding: 6, transition: "color 0.2s" }}
                            onMouseEnter={e => e.currentTarget.style.color = COLORS.gold}
                            onMouseLeave={e => e.currentTarget.style.color = "rgba(245,240,235,0.4)"}><Icon.Edit /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* INQUIRIES TAB */}
        {activeTab === "inquiries" && (
          <div>
            {inquiries.map(inq => (
              <div key={inq.id} className="admin-card" style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div>
                    <h3 style={{ fontFamily: FONTS.display, fontSize: 20, color: COLORS.chalk, marginBottom: 4 }}>{inq.name}</h3>
                    <div style={{ display: "flex", gap: 16, fontSize: 13, color: "rgba(245,240,235,0.4)" }}>
                      <span>{inq.email}</span>
                      <span>·</span>
                      <span>{inq.date}</span>
                    </div>
                  </div>
                  <span className="tag">{inq.service}</span>
                </div>
                <p style={{ fontSize: 15, color: "rgba(245,240,235,0.6)", lineHeight: 1.7, marginBottom: 20 }}>{inq.message}</p>
                <div style={{ display: "flex", gap: 12 }}>
                  <button className="btn-ghost"><Icon.Mail /> Reply</button>
                  <button className="btn-ghost" style={{ color: "#8a9e8c", borderColor: "rgba(138,158,140,0.3)" }}><Icon.Check /> Mark Handled</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PORTFOLIO TAB */}
        {activeTab === "portfolio" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
              <h2 style={{ fontFamily: FONTS.display, fontSize: 24, color: COLORS.chalk }}>Portfolio Manager</h2>
              <button className="btn-primary"><Icon.Plus /> Add Work</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
              {PORTFOLIO_DATA.map(item => (
                <div key={item.id} style={{ position: "relative", overflow: "hidden" }}>
                  <div style={{ width: "100%", paddingBottom: "100%", background: item.gradient, position: "relative" }}>
                    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>📸</div>
                  </div>
                  <div style={{ background: COLORS.ash, padding: "12px 16px", border: "1px solid rgba(245,240,235,0.06)" }}>
                    <div style={{ fontSize: 13, color: COLORS.chalk, marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.title}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="tag" style={{ fontSize: 10 }}>{item.category}</span>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button style={{ background: "none", color: "rgba(245,240,235,0.3)", transition: "color 0.2s" }}
                          onMouseEnter={e => e.currentTarget.style.color = COLORS.gold}
                          onMouseLeave={e => e.currentTarget.style.color = "rgba(245,240,235,0.3)"}><Icon.Edit /></button>
                        <button style={{ background: "none", color: "rgba(245,240,235,0.3)", transition: "color 0.2s" }}
                          onMouseEnter={e => e.currentTarget.style.color = COLORS.rose}
                          onMouseLeave={e => e.currentTarget.style.color = "rgba(245,240,235,0.3)"}><Icon.Trash /></button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CLIENTS TAB */}
        {activeTab === "clients" && (
          <div className="admin-card">
            <h2 style={{ fontFamily: FONTS.display, fontSize: 24, color: COLORS.chalk, marginBottom: 24 }}>Client Directory</h2>
            <table>
              <thead><tr><th>Name</th><th>Service</th><th>Date</th><th>Status</th><th>Value</th></tr></thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b.id}>
                    <td style={{ color: COLORS.chalk }}>{b.client}</td>
                    <td>{b.service}</td>
                    <td>{b.date}</td>
                    <td><span className={`status-badge status-${b.status}`}>{b.status}</span></td>
                    <td style={{ color: COLORS.gold }}>{b.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === "settings" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {[
              { title: "Business Info", fields: ["Business Name", "Email", "Phone", "Address"] },
              { title: "Email Settings", fields: ["SMTP Host", "SMTP Port", "From Email", "From Name"] },
            ].map((section, i) => (
              <div key={i} className="admin-card">
                <h3 style={{ fontFamily: FONTS.display, fontSize: 20, color: COLORS.chalk, marginBottom: 24 }}>{section.title}</h3>
                {section.fields.map(f => (
                  <div key={f} style={{ marginBottom: 20 }}>
                    <label style={{ fontFamily: FONTS.sans, fontSize: 11, letterSpacing: "0.1em", color: "rgba(245,240,235,0.4)", textTransform: "uppercase", display: "block", marginBottom: 8 }}>{f}</label>
                    <input placeholder={`Enter ${f.toLowerCase()}`} style={{ background: COLORS.smoke }} />
                  </div>
                ))}
                <button className="btn-ghost" style={{ marginTop: 8 }}>Save Changes <Icon.Check /></button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("Home");
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);

  // Admin flow
  if (page === "Admin") {
    if (!adminLoggedIn) return <AdminLogin onLogin={() => setAdminLoggedIn(true)} />;
    return <AdminDashboard onLogout={() => { setAdminLoggedIn(false); setPage("Home"); }} />;
  }

  const renderPage = () => {
    switch (page) {
      case "Home": return <HomePage setPage={setPage} />;
      case "About": return <AboutPage setPage={setPage} />;
      case "Services": return <ServicesPage setPage={setPage} />;
      case "Portfolio": return <PortfolioPage />;
      case "Packages": return <PackagesPage setPage={setPage} />;
      case "Testimonials": return <TestimonialsPage />;
      case "FAQ": return <FAQPage />;
      case "Contact": return <ContactPage />;
      case "Book": return <BookingPage />;
      default: return <HomePage setPage={setPage} />;
    }
  };

  return (
    <div className="grain">
      <GlobalStyles />
      <Navbar currentPage={page} setPage={setPage} />
      <main>{renderPage()}</main>
      <Footer setPage={setPage} />

      {/* WhatsApp Float
      <a 
        href="https://wa.me/919876445623?text=Hi%20The%20Maker%20Vibes!%20I%20would%20like%20to%20inquire%20about%20a%20photography%20session." 
        target="_blank" 
        rel="noopener noreferrer" 
        className="whatsapp-float"
      >
        <Icon.WhatsApp />
      </a> */}

      {/* Newsletter strip */}
      <div style={{ background: COLORS.ash, borderTop: "1px solid rgba(200,169,110,0.15)", padding: "24px 48px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16, position: "relative", zIndex: 1 }}>
        <div>
          <div style={{ fontFamily: FONTS.display, fontSize: 18, color: COLORS.chalk }}>Stay Inspired</div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 12, color: "rgba(245,240,235,0.4)" }}>Behind-the-scenes, new work & exclusive offers</div>
        </div>
        <div style={{ display: "flex", gap: 0 }}>
          <input placeholder="Your email address" style={{ width: 280, background: COLORS.smoke, borderRight: "none" }} />
          <button className="btn-primary" style={{ flexShrink: 0 }}>Subscribe</button>
        </div>
      </div>
    </div>
  );
}
