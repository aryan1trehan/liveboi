"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

// ── Project data ────────────────────────────────────────────────────────────
const layer1 = [
  { title: "BOAT",      category: "CONSUMER TECH • SEO",      wordmark: "boAt",      resultLine: "[X] keywords ranked on page 1",         bg: "linear-gradient(160deg,#2a2a3a,#0e0e1a)" },
  { title: "ASTROTALK", category: "ASTROLOGY APP • SEO",       wordmark: "ASTROTALK", resultLine: "[X]% organic traffic growth",            bg: "linear-gradient(160deg,#c8b89a,#906840)" },
];
const layer2 = [
  { title: "VSURE",     category: "INSURANCE • SOCIAL MEDIA",    wordmark: "VSURE",    resultLine: "3.35L+ total views",                     bg: "linear-gradient(160deg,#222,#0a0a0a)" },
  { title: "RANGAT",    category: "FASHION • SHOPIFY + SEO",    wordmark: "RANGAT",   resultLine: "Store built and ranking in [X] weeks",    bg: "linear-gradient(160deg,#6a7878,#2a3838)" },
];

// ── Sparkline SVG ───────────────────────────────────────────────────────────
function Sparkline() {
  return (
    <div
      style={{
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 6,
        padding: "8px 10px 6px",
      }}
    >
      <div
        className="flex justify-between mb-1"
        style={{ fontSize: 7, letterSpacing: "0.12em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", lineHeight: 1.4 }}
      >
        <span>Monthly<br/>Trajectory</span>
        <span style={{ textAlign: "right" }}>M0 →<br/>M11</span>
      </div>
      <svg viewBox="0 0 100 36" preserveAspectRatio="none" style={{ width: "100%", height: 28, display: "block" }}>
        <polyline
          points="0,34 9,32 18,30 27,27 36,24 45,20 54,16 63,12 72,8 81,5 90,3 100,1"
          fill="none"
          stroke="#e63946"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

// ── boAt case-study card ─────────────────────────────────────────────────────
function BoatCard() {
  const stats = [
    { val: "3,500", label: "Blogs Published" },
    { val: "200",   label: "Backlinks Acquired" },
    { val: "250+",  label: "Top-5 Keywords" },
  ];

  return (
    <div className="flex flex-col h-full rounded-2xl overflow-hidden" style={{ background: "#080808" }}>

      {/* Label bar — same style as Card */}
      <div
        className="flex items-center justify-between px-5 py-4 shrink-0"
        style={{
          background: "rgba(14,14,14,0.95)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div className="flex items-baseline gap-3">
          <span className="text-sm font-black tracking-widest uppercase text-white">BOAT</span>
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-white/40">
            • CONSUMER TECH • SEO
          </span>
        </div>
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: "#fff" }}
          whileTap={{ scale: 0.93 }}
          className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white/70 transition-colors"
          style={{ willChange: "transform" }}
        >
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 11.5L11.5 2.5M11.5 2.5H5.5M11.5 2.5V8.5"
              stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.button>
      </div>

      {/* Case-study body */}
      <div
        className="flex-1 grid min-h-0"
        className="portfolio-card-body" style={{ gridTemplateColumns: "1fr 1.3fr 1fr", padding: "1.25rem 1.25rem 0" }}
      >
        {/* Left — brand + quote */}
        <div className="flex flex-col justify-between pb-4 pr-3" style={{ borderRight: "1px solid rgba(255,255,255,0.06)" }}>
          <div>
            <p style={{ fontSize: 8, letterSpacing: "0.22em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: "0.4rem" }}>
              Audio &amp; Wearables
            </p>
            <p
              className="font-black text-white leading-none uppercase"
              style={{
                fontFamily: "var(--font-barlow-condensed), Arial Narrow, Arial, sans-serif",
                fontSize: "clamp(28px, 3.5vw, 48px)",
                letterSpacing: "-0.02em",
              }}
            >
              BOAT
            </p>
          </div>
          <div>
            <p
              style={{
                fontFamily: "var(--font-fraunces), Georgia, serif",
                fontStyle: "italic",
                fontSize: "clamp(10px, 1vw, 12px)",
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.55,
                marginBottom: "0.5rem",
              }}
            >
              &ldquo;Competing with global giants on search and winning category terms.&rdquo;
            </p>
            <p style={{ fontSize: 8, letterSpacing: "0.18em", color: "rgba(255,255,255,0.25)", textTransform: "uppercase" }}>
              — Digital Marketing, boAt
            </p>
          </div>
        </div>

        {/* Centre — headline metric */}
        <div className="flex flex-col justify-center items-center px-4 text-center">
          <div className="flex items-center gap-1.5 mb-2">
            <span style={{ width: 6, height: 6, background: "#e63946", borderRadius: "50%", display: "inline-block", flexShrink: 0 }} />
            <span style={{ fontSize: 8, letterSpacing: "0.2em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" }}>
              Verified Result
            </span>
          </div>
          <p
            style={{
              fontFamily: "var(--font-fraunces), Georgia, serif",
              fontStyle: "italic",
              fontSize: "clamp(44px, 6vw, 80px)",
              color: "#e63946",
              lineHeight: 0.95,
              margin: 0,
            }}
          >
            +200%
          </p>
          <p style={{ fontSize: "clamp(10px, 1vw, 13px)", color: "rgba(255,255,255,0.55)", marginTop: "0.5rem", lineHeight: 1.3 }}>
            non-brand organic traffic
          </p>
          <p style={{ fontSize: 8, letterSpacing: "0.14em", color: "rgba(255,255,255,0.2)", textTransform: "uppercase", marginTop: "0.75rem", lineHeight: 1.5 }}>
            Measured against<br/>90-day baseline*
          </p>
        </div>

        {/* Right — sparkline + stats */}
        <div className="flex flex-col gap-2 pl-3 pb-4" style={{ borderLeft: "1px solid rgba(255,255,255,0.06)" }}>
          <Sparkline />
          {stats.map((s) => (
            <div
              key={s.label}
              style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "0.4rem" }}
            >
              <p
                className="text-white font-black leading-none"
                style={{ fontSize: "clamp(14px, 1.8vw, 22px)" }}
              >
                {s.val}
              </p>
              <p style={{ fontSize: 7, letterSpacing: "0.16em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginTop: 2 }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer bar */}
      <div
        className="px-5 py-2 shrink-0"
        style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
      >
        <p style={{ fontSize: 7, letterSpacing: "0.22em", color: "rgba(255,255,255,0.18)", textTransform: "uppercase" }}>
          Field Notes · Vol. 01 · All Results Audited
        </p>
      </div>
    </div>
  );
}

// ── Astrotalk case-study card ────────────────────────────────────────────────
function AstrotalkCard() {
  const stats = [
    { val: "1,200+", label: "Keywords Ranked" },
    { val: "40",     label: "Domain Authority" },
    { val: "+12%",   label: "MoM Growth" },
  ];

  // Astrotalk orange
  const accent = "#FF6B00";

  return (
    <div className="flex flex-col h-full rounded-2xl overflow-hidden" style={{ background: "#0a0806" }}>

      {/* Label bar */}
      <div
        className="flex items-center justify-between px-5 py-4 shrink-0"
        style={{
          background: "rgba(16,10,4,0.95)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div className="flex items-baseline gap-3">
          <span className="text-sm font-black tracking-widest uppercase text-white">ASTROTALK</span>
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase" style={{ color: "rgba(255,255,255,0.4)" }}>
            • ASTROLOGY APP • SEO
          </span>
        </div>
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: "#fff" }}
          whileTap={{ scale: 0.93 }}
          className="w-9 h-9 rounded-full border flex items-center justify-center transition-colors"
          style={{ borderColor: "rgba(255,255,255,0.25)", color: "rgba(255,255,255,0.7)", willChange: "transform" }}
        >
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 11.5L11.5 2.5M11.5 2.5H5.5M11.5 2.5V8.5"
              stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.button>
      </div>

      {/* Case-study body */}
      <div
        className="flex-1 grid min-h-0"
        className="portfolio-card-body" style={{ gridTemplateColumns: "1fr 1.3fr 1fr", padding: "1.25rem 1.25rem 0" }}
      >
        {/* Left — brand + quote */}
        <div className="flex flex-col justify-between pb-4 pr-3" style={{ borderRight: "1px solid rgba(255,107,0,0.12)" }}>
          <div>
            <p style={{ fontSize: 8, letterSpacing: "0.22em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: "0.4rem" }}>
              Astrology Platform
            </p>
            <p
              className="font-black text-white leading-none uppercase"
              style={{
                fontFamily: "var(--font-barlow-condensed), Arial Narrow, Arial, sans-serif",
                fontSize: "clamp(20px, 2.6vw, 36px)",
                letterSpacing: "-0.02em",
              }}
            >
              ASTROTALK
            </p>
          </div>
          <div>
            <p
              style={{
                fontFamily: "var(--font-fraunces), Georgia, serif",
                fontStyle: "italic",
                fontSize: "clamp(10px, 1vw, 12px)",
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.55,
                marginBottom: "0.5rem",
              }}
            >
              &ldquo;From a niche app to a search-first brand. Organic is now our biggest acquisition channel.&rdquo;
            </p>
            <p style={{ fontSize: 8, letterSpacing: "0.18em", color: "rgba(255,255,255,0.25)", textTransform: "uppercase" }}>
              — Growth Lead, Astrotalk
            </p>
          </div>
        </div>

        {/* Centre — headline metric */}
        <div className="flex flex-col justify-center items-center px-4 text-center">
          <div className="flex items-center gap-1.5 mb-2">
            <span style={{ width: 6, height: 6, background: accent, borderRadius: "50%", display: "inline-block", flexShrink: 0 }} />
            <span style={{ fontSize: 8, letterSpacing: "0.2em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" }}>
              Verified Result
            </span>
          </div>
          <p
            style={{
              fontFamily: "var(--font-fraunces), Georgia, serif",
              fontStyle: "italic",
              fontSize: "clamp(44px, 6vw, 80px)",
              color: accent,
              lineHeight: 0.95,
              margin: 0,
            }}
          >
            +200%
          </p>
          <p style={{ fontSize: "clamp(10px, 1vw, 13px)", color: "rgba(255,255,255,0.55)", marginTop: "0.5rem", lineHeight: 1.3 }}>
            organic traffic
          </p>
          <p style={{ fontSize: 8, letterSpacing: "0.14em", color: "rgba(255,255,255,0.2)", textTransform: "uppercase", marginTop: "0.75rem", lineHeight: 1.5 }}>
            Measured against<br/>90-day baseline*
          </p>
        </div>

        {/* Right — sparkline + stats */}
        <div className="flex flex-col gap-2 pl-3 pb-4" style={{ borderLeft: "1px solid rgba(255,107,0,0.12)" }}>
          {/* Sparkline with orange stroke */}
          <div style={{ border: "1px solid rgba(255,107,0,0.15)", borderRadius: 6, padding: "8px 10px 6px" }}>
            <div
              className="flex justify-between mb-1"
              style={{ fontSize: 7, letterSpacing: "0.12em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", lineHeight: 1.4 }}
            >
              <span>Monthly<br/>Trajectory</span>
              <span style={{ textAlign: "right" }}>M0 →<br/>M11</span>
            </div>
            <svg viewBox="0 0 100 36" preserveAspectRatio="none" style={{ width: "100%", height: 28, display: "block" }}>
              <polyline
                points="0,34 9,32 18,30 27,27 36,24 45,20 54,16 63,12 72,8 81,5 90,3 100,1"
                fill="none"
                stroke={accent}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          {stats.map((s) => (
            <div
              key={s.label}
              style={{ borderTop: "1px solid rgba(255,107,0,0.1)", paddingTop: "0.4rem" }}
            >
              <p className="text-white font-black leading-none" style={{ fontSize: "clamp(14px, 1.8vw, 22px)" }}>
                {s.val}
              </p>
              <p style={{ fontSize: 7, letterSpacing: "0.16em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginTop: 2 }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer bar */}
      <div className="px-5 py-2 shrink-0" style={{ borderTop: "1px solid rgba(255,107,0,0.08)" }}>
        <p style={{ fontSize: 7, letterSpacing: "0.22em", color: "rgba(255,255,255,0.18)", textTransform: "uppercase" }}>
          Field Notes · Vol. 01 · All Results Audited
        </p>
      </div>
    </div>
  );
}

// ── Rangat case-study card ───────────────────────────────────────────────────
function RangatCard() {
  const accent = "#6A9B52"; // Rangat forest green
  const stats = [
    { val: "19/MO",  label: "AI Search Citations" },
    { val: "80",     label: "Keywords Ranked" },
    { val: "+6%",    label: "MoM Traffic Growth" },
  ];

  return (
    <div className="flex flex-col h-full rounded-2xl overflow-hidden" style={{ background: "#080603" }}>

      {/* Label bar */}
      <div
        className="flex items-center justify-between px-5 py-4 shrink-0"
        style={{
          background: "rgba(12,9,4,0.97)",
          borderBottom: "1px solid rgba(106,155,82,0.12)",
        }}
      >
        <div className="flex items-baseline gap-3">
          <span className="text-sm font-black tracking-widest uppercase text-white">RANGAT</span>
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase" style={{ color: "rgba(255,255,255,0.4)" }}>
            • LUXURY ETHNIC WEAR • SEO
          </span>
        </div>
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: "#fff" }}
          whileTap={{ scale: 0.93 }}
          className="w-9 h-9 rounded-full border flex items-center justify-center transition-colors"
          style={{ borderColor: "rgba(106,155,82,0.3)", color: "rgba(255,255,255,0.7)", willChange: "transform" }}
        >
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 11.5L11.5 2.5M11.5 2.5H5.5M11.5 2.5V8.5"
              stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.button>
      </div>

      {/* Case-study body */}
      <div
        className="flex-1 grid min-h-0"
        className="portfolio-card-body" style={{ gridTemplateColumns: "1fr 1.3fr 1fr", padding: "1.25rem 1.25rem 0" }}
      >
        {/* Left — brand + quote */}
        <div className="flex flex-col justify-between pb-4 pr-3" style={{ borderRight: `1px solid rgba(106,155,82,0.1)` }}>
          <div>
            <p style={{ fontSize: 8, letterSpacing: "0.22em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: "0.4rem" }}>
              Jaipur, India
            </p>
            <p
              className="font-black text-white leading-none uppercase"
              style={{
                fontFamily: "var(--font-barlow-condensed), Arial Narrow, Arial, sans-serif",
                fontSize: "clamp(24px, 3vw, 42px)",
                letterSpacing: "-0.02em",
              }}
            >
              RANGAT
            </p>
            <p style={{ fontSize: 8, letterSpacing: "0.18em", marginTop: "0.3rem", textTransform: "uppercase", color: accent, opacity: 0.8 }}>
              +23% Organic Sessions
            </p>
          </div>
          <div>
            <p
              style={{
                fontFamily: "var(--font-fraunces), Georgia, serif",
                fontStyle: "italic",
                fontSize: "clamp(10px, 1vw, 12px)",
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.55,
                marginBottom: "0.5rem",
              }}
            >
              &ldquo;Jaipur&apos;s most searched ethnic wear brand — that is what GA4 is telling us now.&rdquo;
            </p>
            <p style={{ fontSize: 8, letterSpacing: "0.18em", color: "rgba(255,255,255,0.25)", textTransform: "uppercase" }}>
              — Founder, Rangat Jaipur
            </p>
          </div>
        </div>

        {/* Centre — headline metric */}
        <div className="flex flex-col justify-center items-center px-4 text-center">
          <div className="flex items-center gap-1.5 mb-2">
            <span style={{ width: 6, height: 6, background: accent, borderRadius: "50%", display: "inline-block", flexShrink: 0 }} />
            <span style={{ fontSize: 8, letterSpacing: "0.2em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" }}>
              Verified Result
            </span>
          </div>
          <p
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: "clamp(52px, 7vw, 92px)",
              color: accent,
              lineHeight: 0.9,
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            7x
          </p>
          <p style={{ fontSize: "clamp(10px, 1vw, 13px)", color: "rgba(255,255,255,0.55)", marginTop: "0.5rem", lineHeight: 1.3 }}>
            peak ROAS
          </p>
          <p style={{ fontSize: 8, letterSpacing: "0.14em", color: "rgba(255,255,255,0.2)", textTransform: "uppercase", marginTop: "0.75rem", lineHeight: 1.5 }}>
            Measured against<br/>90-day baseline*
          </p>
        </div>

        {/* Right — sparkline + stats */}
        <div className="flex flex-col gap-2 pl-3 pb-4" style={{ borderLeft: `1px solid rgba(106,155,82,0.1)` }}>
          {/* Sparkline with gold stroke */}
          <div style={{ border: "1px solid rgba(106,155,82,0.18)", borderRadius: 6, padding: "8px 10px 6px" }}>
            <div
              className="flex justify-between mb-1"
              style={{ fontSize: 7, letterSpacing: "0.12em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", lineHeight: 1.4 }}
            >
              <span>Monthly<br/>Trajectory</span>
              <span style={{ textAlign: "right" }}>M0 →<br/>M11</span>
            </div>
            <svg viewBox="0 0 100 36" preserveAspectRatio="none" style={{ width: "100%", height: 28, display: "block" }}>
              <polyline
                points="0,34 9,33 18,31 27,29 36,26 45,22 54,18 63,14 72,10 81,6 90,3 100,1"
                fill="none"
                stroke={accent}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          {stats.map((s) => (
            <div
              key={s.label}
              style={{ borderTop: "1px solid rgba(106,155,82,0.08)", paddingTop: "0.4rem" }}
            >
              <p className="text-white font-black leading-none" style={{ fontSize: "clamp(14px, 1.8vw, 22px)" }}>
                {s.val}
              </p>
              <p style={{ fontSize: 7, letterSpacing: "0.16em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginTop: 2 }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer bar */}
      <div className="px-5 py-2 shrink-0" style={{ borderTop: "1px solid rgba(106,155,82,0.08)" }}>
        <p style={{ fontSize: 7, letterSpacing: "0.22em", color: "rgba(255,255,255,0.18)", textTransform: "uppercase" }}>
          Field Notes · Vol. 01 · All Results Audited
        </p>
      </div>
    </div>
  );
}

// ── VSure case-study card ────────────────────────────────────────────────────
function VsureCard() {
  const accent = "#8B7FF5"; // VSure purple
  const stats = [
    { val: "33.6K", label: "Viral Reel Views" },
    { val: "+15%",  label: "MoM New Followers" },
  ];

  return (
    <div className="flex flex-col h-full rounded-2xl overflow-hidden" style={{ background: "#07060b" }}>

      {/* Label bar */}
      <div
        className="flex items-center justify-between px-5 py-4 shrink-0"
        style={{
          background: "rgba(10,8,16,0.97)",
          borderBottom: "1px solid rgba(139,127,245,0.12)",
        }}
      >
        <div className="flex items-baseline gap-3">
          <span className="text-sm font-black tracking-widest uppercase text-white">VSURE</span>
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase" style={{ color: "rgba(255,255,255,0.4)" }}>
            • INSURANCE • SOCIAL MEDIA
          </span>
        </div>
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: "#fff" }}
          whileTap={{ scale: 0.93 }}
          className="w-9 h-9 rounded-full border flex items-center justify-center transition-colors"
          style={{ borderColor: "rgba(139,127,245,0.3)", color: "rgba(255,255,255,0.7)", willChange: "transform" }}
        >
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 11.5L11.5 2.5M11.5 2.5H5.5M11.5 2.5V8.5"
              stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.button>
      </div>

      {/* Case-study body */}
      <div
        className="flex-1 grid min-h-0"
        className="portfolio-card-body" style={{ gridTemplateColumns: "1fr 1.3fr 1fr", padding: "1.25rem 1.25rem 0" }}
      >
        {/* Left — brand + quote */}
        <div className="flex flex-col justify-between pb-4 pr-3" style={{ borderRight: "1px solid rgba(139,127,245,0.1)" }}>
          <div>
            <p style={{ fontSize: 8, letterSpacing: "0.22em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: "0.4rem" }}>
              Insurance SaaS
            </p>
            <p
              className="font-black text-white leading-none uppercase"
              style={{
                fontFamily: "var(--font-barlow-condensed), Arial Narrow, Arial, sans-serif",
                fontSize: "clamp(24px, 3vw, 42px)",
                letterSpacing: "-0.02em",
              }}
            >
              VSURE
            </p>
          </div>
          <div>
            <p
              style={{
                fontFamily: "var(--font-fraunces), Georgia, serif",
                fontStyle: "italic",
                fontSize: "clamp(10px, 1vw, 12px)",
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.55,
                marginBottom: "0.5rem",
              }}
            >
              &ldquo;V-Sure is now in front of founders, CXOs and investors where they spend their professional time.&rdquo;
            </p>
            <p style={{ fontSize: 8, letterSpacing: "0.18em", color: "rgba(255,255,255,0.25)", textTransform: "uppercase" }}>
              — Social Strategy, V-Sure
            </p>
          </div>
        </div>

        {/* Centre — headline metric */}
        <div className="flex flex-col justify-center items-center px-4 text-center">
          <div className="flex items-center gap-1.5 mb-2">
            <span style={{ width: 6, height: 6, background: accent, borderRadius: "50%", display: "inline-block", flexShrink: 0 }} />
            <span style={{ fontSize: 8, letterSpacing: "0.2em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" }}>
              Verified Result
            </span>
          </div>
          <p
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: "clamp(44px, 6vw, 80px)",
              color: accent,
              lineHeight: 0.9,
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            3.35L+
          </p>
          <p style={{ fontSize: "clamp(10px, 1vw, 13px)", color: "rgba(255,255,255,0.55)", marginTop: "0.5rem", lineHeight: 1.3 }}>
            total views
          </p>
          <p style={{ fontSize: 8, letterSpacing: "0.14em", color: "rgba(255,255,255,0.2)", textTransform: "uppercase", marginTop: "0.75rem", lineHeight: 1.5 }}>
            Instagram<br/>only*
          </p>
        </div>

        {/* Right — sparkline + stats */}
        <div className="flex flex-col gap-2 pl-3 pb-4" style={{ borderLeft: "1px solid rgba(139,127,245,0.1)" }}>
          {/* Sparkline with purple stroke */}
          <div style={{ border: "1px solid rgba(139,127,245,0.18)", borderRadius: 6, padding: "8px 10px 6px" }}>
            <div
              className="flex justify-between mb-1"
              style={{ fontSize: 7, letterSpacing: "0.12em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", lineHeight: 1.4 }}
            >
              <span>Monthly<br/>Trajectory</span>
              <span style={{ textAlign: "right" }}>M0 →<br/>M11</span>
            </div>
            <svg viewBox="0 0 100 36" preserveAspectRatio="none" style={{ width: "100%", height: 28, display: "block" }}>
              <polyline
                points="0,34 9,33 18,30 27,28 36,24 45,19 54,15 63,11 72,8 81,5 90,3 100,1"
                fill="none"
                stroke={accent}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          {stats.map((s) => (
            <div
              key={s.label}
              style={{ borderTop: "1px solid rgba(139,127,245,0.08)", paddingTop: "0.4rem" }}
            >
              <p className="text-white font-black leading-none" style={{ fontSize: "clamp(14px, 1.8vw, 22px)" }}>
                {s.val}
              </p>
              <p style={{ fontSize: 7, letterSpacing: "0.16em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginTop: 2 }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer bar */}
      <div className="px-5 py-2 shrink-0" style={{ borderTop: "1px solid rgba(139,127,245,0.08)" }}>
        <p style={{ fontSize: 7, letterSpacing: "0.22em", color: "rgba(255,255,255,0.18)", textTransform: "uppercase" }}>
          Field Notes · Vol. 01 · All Results Audited
        </p>
      </div>
    </div>
  );
}

// ── Single project card ─────────────────────────────────────────────────────
function Card({ title, category, wordmark, resultLine, bg }: {
  title: string; category: string; wordmark: string; resultLine: string; bg: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="flex flex-col h-full rounded-2xl overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Label bar */}
      <div
        className="flex items-center justify-between px-5 py-4 shrink-0"
        style={{
          background: "rgba(14,14,14,0.90)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div className="flex items-baseline gap-3 flex-wrap">
          <span className="text-sm font-black tracking-widest uppercase text-white">{title}</span>
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-white/40">
            • {category}
          </span>
          {hovered && (
            <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-white/40">
              / {resultLine}
            </span>
          )}
        </div>
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: "#fff" }}
          whileTap={{ scale: 0.93 }}
          className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white/70 transition-colors"
          style={{ willChange: "transform" }}
        >
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 11.5L11.5 2.5M11.5 2.5H5.5M11.5 2.5V8.5"
              stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.button>
      </div>

      {/* Image area */}
      <div className="relative flex-1" style={{ background: bg }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="text-white font-black tracking-tighter select-none"
            style={{
              fontSize: "clamp(40px, 8vw, 100px)",
              fontFamily: "var(--font-barlow-condensed), Arial Narrow, Arial, sans-serif",
              opacity: 0.85,
              textShadow: "0 2px 40px rgba(0,0,0,0.5)",
            }}
          >
            {wordmark}
          </span>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-black/30 to-transparent" />
      </div>
    </div>
  );
}

// ── Main export ─────────────────────────────────────────────────────────────
export default function Portfolio() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Scroll progress over the 300vh section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Layer 2 slides up from 100% → 0% during the middle of the scroll
  const layer2Y = useTransform(scrollYProgress, [0.25, 0.65], ["100%", "0%"]);
  // Layer 1 scales down very slightly as layer 2 rises
  const layer1Scale = useTransform(scrollYProgress, [0.35, 0.65], [1, 0.96]);

  return (
    <section
      className="enh-glow relative bg-[#0d0d0d] text-white"
      style={{ borderRadius: "40px", marginTop: "-40px", zIndex: 10 }}
    >
      {/* ── Header: label + SELECTED / WORK ── */}
      <div className="pt-16 px-4 md:px-8">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-white/30">✦</span>
          <p className="text-[11px] tracking-[0.28em] text-white/30 uppercase font-medium">
            The Receipts
          </p>
        </div>

        <div className="overflow-hidden">
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-black leading-none uppercase text-white"
            style={{
              fontFamily: "var(--font-barlow-condensed), Arial Narrow, Arial, sans-serif",
              fontWeight: 900, fontSize: "clamp(72px,18vw,220px)", letterSpacing: "-0.02em",
            }}
          >
            SELECTED
          </motion.div>
        </div>

        <div className="overflow-hidden -mt-3 md:-mt-5 mb-10">
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-black leading-none uppercase text-white/20"
            style={{
              fontFamily: "var(--font-barlow-condensed), Arial Narrow, Arial, sans-serif",
              fontWeight: 900, fontSize: "clamp(72px,18vw,220px)", letterSpacing: "-0.02em",
            }}
          >
            WORK
          </motion.div>
        </div>
      </div>

      {/* ── Scroll-stacked card grid ── */}
      {/* This div is 300vh tall — provides the scroll travel distance */}
      <div ref={sectionRef} style={{ height: "300vh" }}>
        {/* Sticky viewport — stays pinned while you scroll the 300vh */}
        <div
          className="sticky px-3 md:px-6 pb-6"
          style={{ top: "64px", height: "calc(100vh - 64px)", overflow: "hidden" }}
        >
          <div className="relative w-full h-full">

            {/* ── Layer 1: Space + Mobile (base) ── */}
            <motion.div
              className="absolute inset-0 grid grid-cols-1 md:grid-cols-2 gap-3"
              style={{ scale: layer1Scale, zIndex: 10, transformOrigin: "top center" }}
            >
              {layer1.map((p) =>
                p.title === "BOAT"      ? <BoatCard key="BOAT" /> :
                p.title === "ASTROTALK" ? <AstrotalkCard key="ASTROTALK" /> :
                <Card key={p.title} {...p} />
              )}
            </motion.div>

            {/* ── Layer 2: Reality + Ecology (slides up over layer 1) ── */}
            <motion.div
              className="absolute inset-0 grid grid-cols-1 md:grid-cols-2 gap-3"
              style={{ y: layer2Y, zIndex: 20 }}
            >
              {layer2.map((p) =>
                p.title === "RANGAT" ? <RangatCard key="RANGAT" /> :
                p.title === "VSURE"  ? <VsureCard  key="VSURE"  /> :
                <Card key={p.title} {...p} />
              )}
            </motion.div>

          </div>
        </div>
      </div>

      {/* ALL PROJECTS button */}
      <div className="px-4 md:px-8 pb-20 pt-10">
        <Link
          href="https://seo.enhanccee.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-white text-black text-sm font-black tracking-widest uppercase px-8 py-4 rounded-full hover:bg-white/90 transition-colors"
        >
          SEE ALL RECEIPTS
          <span className="text-base font-black">+</span>
        </Link>
      </div>
    </section>
  );
}
