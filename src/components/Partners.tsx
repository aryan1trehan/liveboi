"use client";
import { useEffect, useState } from "react";

// Front 8 — shown on WHITE background (starting state)
const frontLogos = [
  { src: "/logos/astrotalk.png",      alt: "Astrotalk"            },
  { src: "/logos/beato.jpg",          alt: "BeatO"                },
  { src: "/logos/boat.png",           alt: "boAt"                 },
  { src: "/logos/floristry.jpeg",     alt: "Floristry Boutique"   },
  { src: "/logos/amthor.png",         alt: "Amthor International" },
  { src: "/logos/falcon.avif",        alt: "The Pink Falcon"      },
  { src: "/logos/responsive.avif",    alt: "Responsive"           },
  { src: "/logos/threadsblocks.avif", alt: "Threads & Blocks"     },
];

// Back 8 — revealed on BLACK background after flip
// invert: true → apply CSS invert(1) so white bg becomes black and dark ink becomes white
const backLogos = [
  { src: "/logos/bunai.png",       alt: "Bunai",      invert: false },
  { src: "/logos/eveman.png",      alt: "Eveman",     invert: false },
  { src: "/logos/outro.png",       alt: "Outro",      invert: false },
  { src: "/logos/vako.png",        alt: "Vako",       invert: false },
  { src: "/logos/yttreasure.png",  alt: "YT Treasure",invert: false },
  { src: "/logos/truecolors.avif", alt: "True Colors",invert: true  },
  { src: "/logos/superkicks.avif", alt: "Superkicks", invert: true  },
  { src: "/logos/sverve.avif",     alt: "Sverve",     invert: true  },
];

export default function Partners() {
  // flipped[i] = true → card i is showing its black back face
  const [flipped, setFlipped] = useState<boolean[]>(Array(8).fill(false));

  useEffect(() => {
    // 16-step cycle:
    // steps 0–7  → flip card 0,1,2,...,7 to BLACK one by one
    // steps 8–15 → flip card 0,1,2,...,7 back to WHITE one by one
    let step = 0;

    const interval = setInterval(() => {
      const cardIdx = step % 8;
      const goingBlack = step < 8;

      setFlipped((prev) => {
        const next = [...prev];
        next[cardIdx] = goingBlack;
        return next;
      });

      step = (step + 1) % 16;
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-[#f0f0f0] pt-16 pb-10 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-xs tracking-[0.35em] text-black/40 uppercase mb-14 font-medium">
          Brands We&apos;ve Grown:
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
          {Array(8).fill(null).map((_, i) => (
            <div
              key={i}
              className="relative h-[130px]"
              style={{ perspective: "800px" }}
            >
              <div
                className="relative w-full h-full transition-transform duration-700 ease-in-out"
                style={{
                  transformStyle: "preserve-3d",
                  transform: flipped[i] ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
              >
                {/* Front — white background */}
                <div
                  className="absolute inset-0 bg-white rounded-2xl flex items-center justify-center px-6 py-4"
                  style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                >
                  <img
                    src={frontLogos[i].src}
                    alt={frontLogos[i].alt}
                    className="max-w-full max-h-full w-full h-full object-contain"
                  />
                </div>

                {/* Back — black background */}
                <div
                  className="absolute inset-0 bg-[#111111] rounded-2xl flex items-center justify-center px-6 py-4"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <img
                    src={backLogos[i].src}
                    alt={backLogos[i].alt}
                    className="max-w-full max-h-full w-full h-full object-contain"
                    style={backLogos[i].invert ? { filter: "invert(1)" } : undefined}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
