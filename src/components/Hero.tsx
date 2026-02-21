"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const Scene3D = dynamic(() => import("./Scene3D"), {
  ssr: false,
  loading: () => (
    <div style={{ position: "absolute", inset: 0, background: "#fafafa", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 32, height: 32, border: "2px solid #e5e5e5", borderTopColor: "#111", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  ),
});

export default function Hero() {
  return (
    <section id="hero" style={{ position: "relative", height: "100vh", display: "flex", alignItems: "center", overflow: "hidden", background: "#fafafa" }}>
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Scene3D />
      </div>

      <div style={{ position: "relative", zIndex: 10, maxWidth: 1400, margin: "0 auto", padding: "0 32px", width: "100%", pointerEvents: "none" }}>
        <div style={{ maxWidth: 520, pointerEvents: "auto" }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mono"
            style={{ fontSize: 12, color: "#888", marginBottom: 24, letterSpacing: "0.05em" }}
          >
            &rarr; Unlimited Content / 4K Streaming / Original Series
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", fontWeight: 500, lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: 32, color: "#111" }}
          >
            Stories without
            <br />
            boundaries
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mono"
            style={{ fontSize: 13, color: "#888", maxWidth: 400, lineHeight: 1.7, marginBottom: 40 }}
          >
            Stream thousands of movies, series, documentaries, and live events.
            Anytime, anywhere, on any device — in breathtaking quality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            style={{ display: "flex", alignItems: "center", gap: 24 }}
          >
            <a
              href="#contact"
              className="mono"
              style={{ fontSize: 13, background: "#111", color: "#fff", padding: "14px 32px", borderRadius: 999, textDecoration: "none", transition: "background 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#333")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#111")}
            >
              Start Free Trial
            </a>
            <a
              href="#services"
              className="mono"
              style={{ fontSize: 13, color: "#888", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#111")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}
            >
              Explore Content &darr;
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          borderTop: "1px solid #e5e5e5",
          background: "rgba(250,250,250,0.85)",
          backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", zIndex: 10,
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "20px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 48, flexWrap: "wrap" }}>
            {[
              { val: "50K+", label: "Titles" },
              { val: "190+", label: "Countries" },
              { val: "4K HDR", label: "Quality" },
              { val: "0 Ads", label: "Experience" },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.02em" }}>{s.val}</span>
                <span className="mono" style={{ fontSize: 10, color: "#888", textTransform: "uppercase", letterSpacing: "0.1em" }}>{s.label}</span>
              </div>
            ))}
          </div>
          <p className="mono" style={{ fontSize: 10, color: "#aaa" }}>Scroll to explore &darr;</p>
        </div>
      </motion.div>
    </section>
  );
}
