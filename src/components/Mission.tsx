"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import Link from "next/link";

// "__UNFAIR__" is a sentinel — renders as "unfair" in Fraunces italic
// "ADVANTAGE." has the period in #081b1b
const lines = [
  ["NOT", "JUST", "ANOTHER", "AGENCY."],
  ["AN", "__UNFAIR__", "ADVANTAGE."],
];

const allWords: { word: string; line: number; idx: number }[] = [];
let globalIdx = 0;
lines.forEach((line, li) => {
  line.forEach((word) => {
    allWords.push({ word, line: li, idx: globalIdx });
    globalIdx++;
  });
});
const totalWords = allWords.length;

const services = ["BRANDING", "SEO", "AEO", "GEO", "META ADS", "SOCIAL"];

// ── Word ────────────────────────────────────────────────────────────────────
function Word({ word }: { word: string }) {
  if (word === "__UNFAIR__") {
    return (
      <span
        style={{
          fontFamily: "var(--font-fraunces), Georgia, serif",
          fontStyle: "italic",
          fontWeight: 400,
          color: "#081b1b",
          fontSize: "1.08em",
          letterSpacing: 0,
          textTransform: "none",
          display: "inline-block",
          marginRight: "0.12em",
          verticalAlign: "baseline",
        }}
      >
        unfair{" "}
      </span>
    );
  }

  if (word === "ADVANTAGE.") {
    return (
      <span style={{ color: "#0b0b0b", display: "inline-block", marginRight: "0.15em" }}>
        ADVANTAGE<span style={{ color: "#081b1b" }}>.</span>{" "}
      </span>
    );
  }

  return (
    <span style={{ color: "#0b0b0b", display: "inline-block", marginRight: "0.15em" }}>
      {word}{" "}
    </span>
  );
}

// ── Line (scroll-driven rise) ────────────────────────────────────────────────
function Line({
  words,
  lineIdx,
  progress,
  startProgress,
}: {
  words: { word: string; line: number; idx: number }[];
  lineIdx: number;
  progress: MotionValue<number>;
  startProgress: number;
}) {
  const y = useTransform(
    progress,
    [Math.max(0, startProgress - 0.05), startProgress + 0.18],
    [80, 0]
  );
  const opacity = useTransform(
    progress,
    [Math.max(0, startProgress - 0.02), startProgress + 0.1],
    [0, 1]
  );

  return (
    <div className="overflow-hidden">
      <motion.div style={{ y, opacity }}>
        {words.map((w) => (
          <Word key={`${lineIdx}-${w.word}-${w.idx}`} word={w.word} />
        ))}
      </motion.div>
    </div>
  );
}

// ── Section ─────────────────────────────────────────────────────────────────
export default function Mission() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.95", "end 0.1"],
  });

  return (
    <section
      ref={containerRef}
      className="bg-[#f0f0f0] py-10 md:py-16 px-6 md:px-10"
    >
      <div className="max-w-[1200px] mx-auto">

        {/* ── Meta row ── */}
        <div
          className="flex items-center justify-between mb-6 md:mb-8"
          style={{
            fontSize: 11,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#6b6b6b",
          }}
        >
          <span>
            <span style={{ color: "#081b1b" }}>✦</span> (02) THE STUDIO
          </span>
          <span>EST. JAIPUR · 40+ BRANDS</span>
        </div>

        {/* ── Headline ── */}
        <h2
          className="leading-[1.0]"
          style={{
            fontFamily: "var(--font-barlow-condensed), Arial Narrow, Arial, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(40px, 7.5vw, 100px)",
            letterSpacing: "-0.01em",
            margin: 0,
          }}
        >
          {lines.map((_, li) => {
            const lineStart = (allWords.findIndex((w) => w.line === li) / totalWords) * 0.35;
            const wordsForLine = allWords.filter((w) => w.line === li);
            return (
              <Line
                key={li}
                words={wordsForLine}
                lineIdx={li}
                progress={scrollYProgress}
                startProgress={lineStart}
              />
            );
          })}
        </h2>

        {/* ── Divider ── */}
        <div
          style={{
            height: 1,
            background: "rgba(11,11,11,0.15)",
            margin: "clamp(1.25rem, 2.5vw, 2rem) 0",
          }}
        />

        {/* ── Bottom grid: services left, copy + buttons right ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-end">

          {/* Left — services list */}
          <div>
            {services.map((s) => (
              <p
                key={s}
                style={{
                  fontSize: 11,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#6b6b6b",
                  lineHeight: 2.2,
                  margin: 0,
                }}
              >
                {s}
              </p>
            ))}
          </div>

          {/* Right — paragraph + buttons */}
          <div className="flex flex-col gap-7">
            <p
              style={{
                fontSize: "clamp(15px, 1.2vw, 18px)",
                lineHeight: 1.55,
                color: "#2a2a2a",
                maxWidth: "32rem",
                margin: 0,
              }}
            >
              Strategy, design and performance under one roof. Built for brands
              that refuse to blend in.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-6 flex-wrap"
            >
              <Link
                href="/our-story"
                className="flex items-center gap-2 bg-black text-white text-[13px] font-bold px-7 py-3.5 rounded-full hover:bg-black/80 transition-colors tracking-wide uppercase"
              >
                Our Story
                <span className="text-base font-black">+</span>
              </Link>
              <Link
                href="/contact"
                className="flex items-center gap-1.5 text-[13px] font-bold text-black hover:text-black/50 transition-colors tracking-widest uppercase"
              >
                Let&apos;s Talk
                <span className="text-base">↗</span>
              </Link>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
