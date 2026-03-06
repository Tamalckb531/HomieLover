"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect, useRef } from "react";

// ---------- Cartoon Dick SVG ----------
function DickSVG({ phase }: { phase: number }) {
  const isShooting = phase === 2;
  const isDone = phase >= 3;

  return (
    <svg
      viewBox="0 0 120 240"
      width="150"
      height="300"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      {/* ---- Testicles ---- */}
      <ellipse
        cx="38" cy="220" rx="30" ry="25"
        fill="#F4C0A0" stroke="#C07060" strokeWidth="2.5"
      />
      <ellipse
        cx="82" cy="220" rx="30" ry="25"
        fill="#F4C0A0" stroke="#C07060" strokeWidth="2.5"
      />
      {/* Testicle crease */}
      <path
        d="M60 200 Q60 235 60 240"
        stroke="#C07060" strokeWidth="1.5" fill="none"
      />

      {/* ---- Shaft ---- */}
      <rect
        x="30" y="100" width="60" height="128"
        rx="20" fill="#F4C0A0" stroke="#C07060" strokeWidth="2.5"
      />
      {/* Shaft veins */}
      <path
        d="M35 125 Q22 142 35 160"
        stroke="#D09070" strokeWidth="1.5" fill="none"
      />
      <path
        d="M85 135 Q98 152 85 172"
        stroke="#D09070" strokeWidth="1.5" fill="none"
      />

      {/* ---- Corona ridge ---- */}
      <ellipse
        cx="60" cy="106" rx="40" ry="14"
        fill="#E88878" stroke="#C07060" strokeWidth="2"
      />

      {/* ---- Glans (head) ---- */}
      <ellipse
        cx="60" cy="70" rx="36" ry="40"
        fill="#F09090" stroke="#C07060" strokeWidth="2.5"
      />

      {/* ---- Urethra ---- */}
      <ellipse
        cx="60" cy="36" rx="7" ry="5"
        fill="#E06060"
      />
      <ellipse
        cx="60" cy="36" rx="4" ry="3"
        fill="#CC4444"
      />

      {/* ---- Shooting lines (only in shoot phase) ---- */}
      {isShooting && (
        <>
          <line x1="60" y1="30" x2="60" y2="5" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.9"/>
          <line x1="60" y1="30" x2="80" y2="10" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.8"/>
          <line x1="60" y1="30" x2="40" y2="8" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.8"/>
          <line x1="60" y1="30" x2="90" y2="20" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
          <line x1="60" y1="30" x2="30" y2="18" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
        </>
      )}

      {/* ---- Eyes ---- */}
      {/* Left eye */}
      <circle cx="46" cy="66" r="9" fill="white" stroke="#555" strokeWidth="1.5"/>
      <circle
        cx={isShooting ? 47.5 : 47}
        cy={isShooting ? 64 : 67}
        r="5" fill="#333"
      />
      <circle cx="45" cy="63" r="2" fill="white"/>

      {/* Right eye */}
      <circle cx="74" cy="66" r="9" fill="white" stroke="#555" strokeWidth="1.5"/>
      <circle
        cx={isShooting ? 75.5 : 75}
        cy={isShooting ? 64 : 67}
        r="5" fill="#333"
      />
      <circle cx="73" cy="63" r="2" fill="white"/>

      {/* ---- Blush cheeks ---- */}
      <ellipse cx="36" cy="76" rx="9" ry="5.5" fill="#FF8090" opacity="0.55"/>
      <ellipse cx="84" cy="76" rx="9" ry="5.5" fill="#FF8090" opacity="0.55"/>

      {/* ---- Mouth ---- */}
      {!isShooting && !isDone && (
        /* Happy smile */
        <path
          d="M47,84 Q60,96 73,84"
          stroke="#555" strokeWidth="2.5" fill="none" strokeLinecap="round"
        />
      )}
      {isShooting && (
        /* Open "O" mouth when shooting */
        <ellipse cx="60" cy="88" rx="10" ry="8" fill="#CC4444" stroke="#555" strokeWidth="2"/>
      )}
      {isDone && (
        /* Satisfied/wink after shooting */
        <>
          <path d="M47,84 Q60,96 73,84" stroke="#555" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          {/* Wink - right eye closed */}
          <path d="M66,66 Q74,61 82,66" stroke="#555" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </>
      )}

      {/* ---- Stars / sparkles around head when shooting ---- */}
      {isShooting && (
        <>
          <text x="5" y="50" fontSize="18" fill="#FFD700">*</text>
          <text x="100" y="45" fontSize="14" fill="#FFD700">*</text>
          <text x="55" y="12" fontSize="16" fill="#FFD700">*</text>
        </>
      )}
    </svg>
  );
}

// ---------- Cum droplet positions ----------
const DROPLETS = [
  // Top edge
  { id: 1,  el: "4%",  et: "3%",  w: 92,  h: 66, r: 15,  d: 0,   br: "68% 32% 55% 45% / 48% 60% 40% 52%" },
  { id: 2,  el: "22%", et: "1%",  w: 58,  h: 42, r: -30, d: 90,  br: "45% 55% 68% 32% / 60% 45% 55% 40%" },
  { id: 3,  el: "44%", et: "0%",  w: 74,  h: 54, r: 10,  d: 160, br: "55% 45% 40% 60% / 50% 65% 35% 50%" },
  { id: 4,  el: "66%", et: "2%",  w: 82,  h: 58, r: -15, d: 45,  br: "60% 40% 52% 48% / 45% 55% 48% 52%" },
  { id: 5,  el: "86%", et: "5%",  w: 68,  h: 50, r: 25,  d: 200, br: "40% 60% 65% 35% / 55% 42% 58% 45%" },
  // Left edge
  { id: 6,  el: "0%",  et: "22%", w: 88,  h: 64, r: -10, d: 115, br: "62% 38% 45% 55% / 52% 68% 32% 48%" },
  { id: 7,  el: "1%",  et: "48%", w: 62,  h: 46, r: 20,  d: 78,  br: "48% 52% 60% 40% / 65% 38% 62% 35%" },
  { id: 8,  el: "0%",  et: "70%", w: 84,  h: 60, r: 5,   d: 170, br: "55% 45% 38% 62% / 48% 55% 45% 52%" },
  // Right edge
  { id: 9,  el: "89%", et: "26%", w: 74,  h: 54, r: -25, d: 135, br: "42% 58% 55% 45% / 60% 40% 65% 35%" },
  { id: 10, el: "87%", et: "50%", w: 90,  h: 66, r: 15,  d: 55,  br: "65% 35% 48% 52% / 42% 60% 38% 62%" },
  { id: 11, el: "90%", et: "72%", w: 62,  h: 46, r: -5,  d: 215, br: "50% 50% 62% 38% / 55% 48% 52% 45%" },
  // Bottom edge
  { id: 12, el: "5%",  et: "86%", w: 80,  h: 58, r: 30,  d: 98,  br: "58% 42% 45% 55% / 48% 62% 38% 52%" },
  { id: 13, el: "26%", et: "89%", w: 84,  h: 62, r: -20, d: 168, br: "45% 55% 62% 38% / 60% 42% 55% 45%" },
  { id: 14, el: "50%", et: "87%", w: 56,  h: 42, r: 8,   d: 38,  br: "62% 38% 42% 58% / 45% 55% 48% 52%" },
  { id: 15, el: "74%", et: "84%", w: 74,  h: 54, r: -12, d: 205, br: "38% 62% 55% 45% / 52% 45% 60% 40%" },
  // Middle scattered
  { id: 16, el: "13%", et: "18%", w: 72,  h: 52, r: 22,  d: 122, br: "55% 45% 38% 62% / 48% 60% 40% 52%" },
  { id: 17, el: "75%", et: "14%", w: 66,  h: 48, r: -18, d: 68,  br: "42% 58% 60% 40% / 55% 45% 50% 50%" },
  { id: 18, el: "10%", et: "40%", w: 104, h: 76, r: 5,   d: 22,  br: "58% 42% 48% 52% / 45% 60% 42% 55%" },
  { id: 19, el: "70%", et: "38%", w: 94,  h: 68, r: -8,  d: 145, br: "45% 55% 55% 45% / 60% 42% 58% 40%" },
  { id: 20, el: "36%", et: "18%", w: 64,  h: 48, r: 18,  d: 82,  br: "60% 40% 45% 55% / 48% 55% 45% 52%" },
];

// ---------- Main Component ----------
export default function LoveContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name") || "Homie";

  // phase 0: dick sliding in
  // phase 1: dick wiggling
  // phase 2: cumming / shooting
  // phase 3: blur transitioning in
  // phase 4: love message shown
  const [phase, setPhase] = useState(0);
  const [copied, setCopied] = useState(false);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 900);
    const t2 = setTimeout(() => setPhase(2), 2500);
    const t3 = setTimeout(() => setPhase(3), 3400);
    const t4 = setTimeout(() => setPhase(4), 5000);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback: select the URL
    }
  };

  // Dick animation per phase
  const getDickStyle = (): React.CSSProperties => {
    const base: React.CSSProperties = {
      position: "absolute",
      bottom: 0,
      left: "50%",
      transformOrigin: "bottom center",
      zIndex: 10,
    };
    if (phase === 0) {
      return {
        ...base,
        animation: "dickSlideIn 0.9s cubic-bezier(0.34,1.56,0.64,1) forwards",
      };
    }
    if (phase === 1) {
      return {
        ...base,
        transform: "translateX(-50%)",
        animation: "dickWiggle 1.4s ease-in-out infinite",
      };
    }
    if (phase === 2) {
      return {
        ...base,
        transform: "translateX(-50%)",
        animation: "dickShoot 0.9s ease-in-out forwards",
      };
    }
    return {
      ...base,
      transform: "translateX(-50%)",
    };
  };

  const isActive = phase >= 2;

  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 30% 20%, #2d0a5e 0%, #1a0530 40%, #0f0118 100%)",
      }}
    >
      {/* Scene layer — gets blurred */}
      <div
        ref={sceneRef}
        className="absolute inset-0"
        style={{
          filter: phase >= 3 ? "blur(14px)" : "none",
          transition: "filter 1.6s ease",
          willChange: "filter",
          animation: phase === 2 ? "screenShake 0.5s ease-in-out" : undefined,
        }}
      >
        {/* Background stars */}
        {[
          { l:"6%", t:"9%", s:2, o:0.6, dur:2.1, del:0 },
          { l:"18%", t:"5%", s:1, o:0.4, dur:1.8, del:0.5 },
          { l:"32%", t:"13%", s:2, o:0.5, dur:2.4, del:0.9 },
          { l:"55%", t:"7%", s:3, o:0.7, dur:2.0, del:0.3 },
          { l:"72%", t:"3%", s:1, o:0.4, dur:1.7, del:1.1 },
          { l:"88%", t:"11%", s:2, o:0.6, dur:2.3, del:0.7 },
          { l:"9%", t:"42%", s:1, o:0.5, dur:1.9, del:0.2 },
          { l:"94%", t:"38%", s:2, o:0.4, dur:2.2, del:0.8 },
          { l:"25%", t:"75%", s:1, o:0.3, dur:2.5, del:1.3 },
          { l:"77%", t:"68%", s:2, o:0.5, dur:1.8, del:0.4 },
          { l:"45%", t:"88%", s:1, o:0.6, dur:2.0, del:1.0 },
          { l:"62%", t:"80%", s:3, o:0.4, dur:2.3, del:0.6 },
        ].map((s, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: s.s,
              height: s.s,
              left: s.l,
              top: s.t,
              opacity: s.o,
              animation: `starTwinkle ${s.dur}s ease-in-out ${s.del}s infinite`,
            }}
          />
        ))}

        {/* Cum droplets */}
        {DROPLETS.map((drop) => (
          <div
            key={drop.id}
            style={{
              position: "absolute",
              left: drop.el,
              top: drop.et,
              width: drop.w,
              height: drop.h,
              borderRadius: drop.br,
              backgroundColor: "rgba(255,255,240,0.92)",
              boxShadow: "0 2px 12px rgba(255,255,255,0.3)",
              opacity: isActive ? 0.92 : 0,
              transform: isActive
                ? `rotate(${drop.r}deg) scale(1)`
                : `rotate(${drop.r}deg) scale(0)`,
              transition: `opacity 0.7s ease ${drop.d}ms, transform 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${drop.d}ms`,
              zIndex: 5,
            }}
          />
        ))}

        {/* Dick character */}
        <div style={getDickStyle()}>
          <DickSVG phase={phase} />
        </div>
      </div>

      {/* Love message — stays sharp above blur */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center z-30"
        style={{
          opacity: phase >= 4 ? 1 : 0,
          transition: "opacity 1s ease",
          pointerEvents: phase >= 4 ? "auto" : "none",
        }}
      >
        <div
          className="text-center px-6"
          style={{
            animation: phase >= 4 ? "messagePop 0.8s cubic-bezier(0.34,1.56,0.64,1) forwards" : undefined,
          }}
        >
          <p
            className="text-2xl font-bold tracking-widest uppercase mb-3"
            style={{
              color: "rgba(255,255,255,0.9)",
              textShadow: "0 0 40px rgba(219,39,119,0.9), 0 0 80px rgba(168,85,247,0.6)",
              letterSpacing: "0.2em",
            }}
          >
            Love you my homie
          </p>
          <h1
            className="font-black leading-none"
            style={{
              fontSize: "clamp(3.5rem, 10vw, 8rem)",
              background: "linear-gradient(135deg, #ff80b5 0%, #c084fc 50%, #ff80b5 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 25px rgba(219,39,119,0.8)) drop-shadow(0 0 60px rgba(168,85,247,0.6))",
              animation: "lovePulse 2.5s ease-in-out infinite",
              wordBreak: "break-word",
            }}
          >
            {name}
          </h1>
        </div>

        {/* Share button */}
        <button
          onClick={handleShare}
          className="mt-10 px-7 py-3 rounded-2xl font-bold text-sm tracking-wide transition-all duration-200"
          style={{
            background: "rgba(255,255,255,0.12)",
            border: "1px solid rgba(255,255,255,0.25)",
            color: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background =
              "rgba(255,255,255,0.22)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background =
              "rgba(255,255,255,0.12)";
          }}
        >
          {copied ? "Link Copied!" : "Share with your Homie"}
        </button>
      </div>

      {/* Footer */}
      <footer
        className="absolute bottom-4 right-5 text-right leading-snug z-40"
        style={{ pointerEvents: "none" }}
      >
        <p className="text-white/40 text-xs">created by Tamal</p>
        <p className="text-white/40 text-xs">Sponsored by Arittra</p>
      </footer>
    </div>
  );
}
