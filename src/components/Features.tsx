"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  { title: "4K HDR + Dolby Atmos", desc: "Crystal-clear picture with cinematic surround sound. Experience content the way creators intended." },
  { title: "Watch Offline", desc: "Download your favorites and watch without internet. Perfect for flights, commutes, and travel." },
  { title: "5 Profiles, 1 Account", desc: "Everyone gets their own space with personalized recommendations, watchlists, and viewing history." },
  { title: "No Ads. Ever.", desc: "Uninterrupted viewing on Standard and Premium plans. Pure content, no distractions." },
  { title: "Smart Recommendations", desc: "Our AI learns what you love and surfaces hidden gems you'd never find on your own." },
  { title: "Stream Anywhere", desc: "TV, phone, tablet, laptop, gaming console. Start on one device, pick up on another seamlessly." },
];

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} style={{ padding: "128px 0", background: "#111", color: "#fff" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ marginBottom: 80 }}>
          <p className="mono" style={{ fontSize: 11, color: "#666", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 16 }}>Why StreamFlow</p>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 500, letterSpacing: "-0.02em" }}>Built for binge-watching</h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "48px 48px" }}>
          {features.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}>
              <h3 style={{ fontSize: 17, fontWeight: 500, marginBottom: 12, letterSpacing: "-0.01em" }}>{f.title}</h3>
              <p className="mono" style={{ fontSize: 11, color: "#777", lineHeight: 1.7 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
