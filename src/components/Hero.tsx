"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const services = ["BRANDING", "UI/UX", "WEB DEV", "SEO", "META ADS"];

export default function Hero() {
  // ── Services ticker ──────────────────────────────────────────────
  const [serviceIdx, setServiceIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setServiceIdx((i) => (i + 1) % services.length), 2000);
    return () => clearInterval(t);
  }, []);

  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="enh-glow enh-glow-hero relative flex flex-col overflow-hidden bg-[#080808]"
      style={{ minHeight: "calc(100vh - 12px)", borderRadius: "20px" }}
    >
      {/* ── Angular moving background ──────────────────────────── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Panel 1 — large left slab */}
        <div className="hero-panel hero-panel-1" />
        {/* Panel 2 — right tall slab */}
        <div className="hero-panel hero-panel-2" />
        {/* Panel 3 — center wedge */}
        <div className="hero-panel hero-panel-3" />
        {/* Panel 4 — top-right corner accent */}
        <div className="hero-panel hero-panel-4" />
        {/* Panel 5 — bottom slab */}
        <div className="hero-panel hero-panel-5" />
        {/* Subtle edge vignette to blend panels */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 110% 80% at 50% 50%, transparent 30%, rgba(8,8,8,0.7) 80%)",
          }}
        />
      </div>

      {/* ── Radial vignette ─────────────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 50% 50%, transparent 20%, rgba(8,8,8,0.55) 70%, rgba(8,8,8,0.95) 100%)",
        }}
      />

      {/* ── ® badge ─────────────────────────────────────────────── */}
      <div className="absolute left-1/2 top-[28%] -translate-x-1/2 z-20 pointer-events-none">
        <span className="text-white/35 text-2xl font-light select-none">®</span>
      </div>

      {/* ── Main ENHANCCEE wordmark ──────────────────────────────── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-black leading-none text-white uppercase select-none whitespace-nowrap"
          style={{
            fontSize: "clamp(60px, 13.5vw, 180px)",
            letterSpacing: "-0.02em",
          }}
        >
          ENHANCCEE
        </motion.h1>
      </div>

      {/* ── Bottom overlay: subtitle + services ticker ───────────── */}
      <div className="absolute bottom-0 left-0 right-0 z-40 pb-8 flex items-end">
        {/* Left: social icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col gap-3 px-6"
        >
          {[
            { label: "IG", href: "https://www.instagram.com/enhanccee?psln=MWw4NTlxdzkzNmJrMQ==" },
            { label: "in", href: "https://www.linkedin.com/company/enhanccee/" },
            { label: "Th", href: "https://www.threads.com/@enhanccee" },
          ].map((s) => (
            <Link
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 border border-white/20 rounded-full flex items-center justify-center text-[10px] font-bold text-white/50 hover:border-white/50 hover:text-white/80 transition-all"
            >
              {s.label}
            </Link>
          ))}
        </motion.div>

        {/* Center: subtitle + service ticker */}
        <div className="flex-1 flex flex-col items-center gap-2">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-white/55 text-sm tracking-widest text-center"
          >
            Built to stand out. Built to grow.
          </motion.p>

          {/* Services one-at-a-time vertical ticker */}
          <div className="h-6 overflow-hidden relative w-64 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={serviceIdx}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="absolute text-xs tracking-[0.35em] text-white/40 uppercase font-medium"
              >
                {services[serviceIdx]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Right: dribbble + extra icon */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col gap-3 px-6"
        >
          {[
            { label: "Fb", href: "https://www.facebook.com/share/195CcxCKam/" },
          ].map((s) => (
            <Link
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 border border-white/20 rounded-full flex items-center justify-center text-[10px] font-bold text-white/50 hover:border-white/50 hover:text-white/80 transition-all"
            >
              {s.label}
            </Link>
          ))}
        </motion.div>
      </div>

      <style>{`
        .hero-panel {
          position: absolute;
          will-change: transform;
        }
        /* Large left angular slab */
        .hero-panel-1 {
          width: 55%;
          height: 140%;
          top: -20%;
          left: -10%;
          background: linear-gradient(160deg, #1e1e1e 0%, #141414 50%, #222 100%);
          transform: rotate(-12deg);
          animation: panel-drift-1 8s ease-in-out infinite alternate;
          box-shadow: inset -2px 0 0 rgba(255,255,255,0.07), 2px 0 20px rgba(0,0,0,0.8);
        }
        /* Right tall slab */
        .hero-panel-2 {
          width: 45%;
          height: 130%;
          top: -15%;
          right: -5%;
          background: linear-gradient(200deg, #1a1a1a 0%, #202020 50%, #181818 100%);
          transform: rotate(-8deg);
          animation: panel-drift-2 11s ease-in-out infinite alternate;
          box-shadow: inset 2px 0 0 rgba(255,255,255,0.06), -2px 0 20px rgba(0,0,0,0.8);
        }
        /* Center wedge */
        .hero-panel-3 {
          width: 30%;
          height: 120%;
          top: -10%;
          left: 35%;
          background: linear-gradient(180deg, #161616 0%, #1c1c1c 100%);
          transform: rotate(-15deg);
          animation: panel-drift-3 13s ease-in-out infinite alternate;
          box-shadow: 0 0 30px rgba(0,0,0,0.9);
        }
        /* Top-right accent */
        .hero-panel-4 {
          width: 28%;
          height: 65%;
          top: -5%;
          right: 12%;
          background: linear-gradient(145deg, #242424 0%, #181818 60%, #111 100%);
          transform: rotate(-20deg);
          animation: panel-drift-4 9s ease-in-out infinite alternate;
          box-shadow: inset 0 -2px 0 rgba(255,255,255,0.08), 0 4px 30px rgba(0,0,0,0.7);
        }
        /* Bottom accent slab */
        .hero-panel-5 {
          width: 70%;
          height: 55%;
          bottom: -15%;
          left: 20%;
          background: linear-gradient(120deg, #1a1a1a 0%, #141414 100%);
          transform: rotate(-6deg);
          animation: panel-drift-5 12s ease-in-out infinite alternate;
          box-shadow: 0 -4px 30px rgba(0,0,0,0.8);
        }
        @keyframes panel-drift-1 {
          0%   { transform: rotate(-12deg) translate(0px, 0px) scale(1); }
          100% { transform: rotate(-9deg) translate(80px, -55px) scale(1.09); }
        }
        @keyframes panel-drift-2 {
          0%   { transform: rotate(-8deg) translate(0px, 0px) scale(1); }
          100% { transform: rotate(-12deg) translate(-70px, 60px) scale(1.07); }
        }
        @keyframes panel-drift-3 {
          0%   { transform: rotate(-15deg) translate(0px, 0px) scale(1); }
          100% { transform: rotate(-12deg) translate(60px, 70px) scale(1.1); }
        }
        @keyframes panel-drift-4 {
          0%   { transform: rotate(-20deg) translate(0px, 0px) scale(1); }
          100% { transform: rotate(-24deg) translate(-55px, -65px) scale(1.08); }
        }
        @keyframes panel-drift-5 {
          0%   { transform: rotate(-6deg) translate(0px, 0px) scale(1); }
          100% { transform: rotate(-3deg) translate(85px, 40px) scale(1.06); }
        }
      `}</style>
    </section>
  );
}
