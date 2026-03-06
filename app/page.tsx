"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const STARS = [
  { left: "4%",  top: "8%",  size: 2, opacity: 0.7, dur: 2.1, delay: 0 },
  { left: "13%", top: "22%", size: 1, opacity: 0.4, dur: 1.8, delay: 0.4 },
  { left: "22%", top: "5%",  size: 3, opacity: 0.6, dur: 2.5, delay: 0.9 },
  { left: "35%", top: "15%", size: 1, opacity: 0.5, dur: 1.6, delay: 0.2 },
  { left: "52%", top: "7%",  size: 2, opacity: 0.8, dur: 2.0, delay: 1.1 },
  { left: "67%", top: "18%", size: 1, opacity: 0.4, dur: 2.3, delay: 0.6 },
  { left: "78%", top: "4%",  size: 2, opacity: 0.6, dur: 1.9, delay: 0.3 },
  { left: "90%", top: "12%", size: 3, opacity: 0.7, dur: 2.2, delay: 0.8 },
  { left: "8%",  top: "45%", size: 1, opacity: 0.5, dur: 1.7, delay: 1.3 },
  { left: "18%", top: "68%", size: 2, opacity: 0.6, dur: 2.4, delay: 0.5 },
  { left: "30%", top: "80%", size: 1, opacity: 0.4, dur: 1.8, delay: 1.0 },
  { left: "42%", top: "90%", size: 2, opacity: 0.5, dur: 2.1, delay: 0.7 },
  { left: "58%", top: "85%", size: 1, opacity: 0.7, dur: 1.6, delay: 0.2 },
  { left: "70%", top: "75%", size: 3, opacity: 0.4, dur: 2.3, delay: 1.2 },
  { left: "83%", top: "55%", size: 2, opacity: 0.6, dur: 2.0, delay: 0.4 },
  { left: "95%", top: "40%", size: 1, opacity: 0.5, dur: 1.9, delay: 0.9 },
  { left: "46%", top: "38%", size: 2, opacity: 0.3, dur: 2.6, delay: 0.6 },
  { left: "60%", top: "50%", size: 1, opacity: 0.4, dur: 1.7, delay: 1.4 },
];

export default function Home() {
  const [name, setName] = useState("");
  const router = useRouter();

  const handleGo = () => {
    const trimmed = name.trim();
    if (trimmed) {
      router.push(`/love?name=${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <main
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 30% 20%, #2d0a5e 0%, #1a0530 40%, #0f0118 100%)",
      }}
    >
      {/* Decorative stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {STARS.map((s, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: s.size,
              height: s.size,
              left: s.left,
              top: s.top,
              opacity: s.opacity,
              animation: `starTwinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Floating neon rings for depth */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 500,
          height: 500,
          border: "1px solid rgba(168,85,247,0.15)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 750,
          height: 750,
          border: "1px solid rgba(219,39,119,0.1)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
        }}
      />

      {/* Dialog Card */}
      <div
        className="relative z-10 w-full max-w-md mx-4 rounded-3xl p-10 shadow-2xl"
        style={{
          background: "rgba(255,255,255,0.97)",
          boxShadow:
            "0 0 0 1px rgba(168,85,247,0.3), 0 25px 60px rgba(0,0,0,0.5), 0 0 80px rgba(168,85,247,0.2)",
        }}
      >
        {/* Logo / Title */}
        <div className="text-center mb-8">
          <h1
            className="text-5xl font-black mb-2 leading-tight"
            style={{
              background: "linear-gradient(135deg, #7c3aed 0%, #db2777 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Homie Lover
          </h1>
          <p className="text-gray-400 text-sm tracking-wide">
            Express your love for your homie
          </p>
        </div>

        {/* Input section */}
        <label className="block text-base font-bold text-gray-700 mb-3">
          Write your homie name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleGo()}
          placeholder="Your homie's name..."
          autoFocus
          className="w-full border-2 border-purple-200 rounded-2xl px-5 py-4 text-lg focus:outline-none focus:border-purple-500 transition-colors mb-6 text-gray-800 placeholder:text-gray-300"
        />

        <button
          onClick={handleGo}
          disabled={!name.trim()}
          className="w-full text-white font-black text-xl py-4 rounded-2xl transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
          style={{
            background: name.trim()
              ? "linear-gradient(135deg, #7c3aed 0%, #db2777 100%)"
              : "#d1d5db",
            transform: name.trim() ? undefined : "none",
            boxShadow: name.trim()
              ? "0 4px 20px rgba(124,58,237,0.4)"
              : "none",
          }}
          onMouseEnter={(e) => {
            if (name.trim())
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(1.03)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
          }}
        >
          GO!
        </button>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 right-5 text-right leading-snug">
        <p className="text-white/40 text-xs">created by Tamal</p>
        <p className="text-white/40 text-xs">Sponsored by Arittra</p>
      </footer>
    </main>
  );
}
