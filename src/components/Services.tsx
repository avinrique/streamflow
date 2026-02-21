"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  { id: "01", title: "Movies", desc: "Blockbusters, indie gems, and award-winning films from every genre. New releases added weekly.", tags: ["4K HDR", "Dolby Atmos", "Offline"] },
  { id: "02", title: "TV Series", desc: "Binge entire seasons of the world's best shows. From thrillers to comedies, dramas to sci-fi.", tags: ["Full Seasons", "New Episodes", "Subtitles"] },
  { id: "03", title: "Originals", desc: "Exclusive content you won't find anywhere else. Award-winning productions crafted by world-class talent.", tags: ["Exclusive", "Award-Winning", "Weekly"] },
  { id: "04", title: "Live Sports", desc: "Stream live events, matches, and tournaments in real-time. Never miss a moment of the action.", tags: ["Real-Time", "Multi-View", "Stats"] },
  { id: "05", title: "Documentaries", desc: "Explore the world through powerful storytelling. Nature, science, history, true crime and more.", tags: ["Curated", "Educational", "4K"] },
  { id: "06", title: "Kids & Family", desc: "A safe, ad-free space for kids. Parental controls, age-appropriate content, and learning shows.", tags: ["Safe", "Ad-Free", "Learning"] },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} style={{ padding: "128px 0", background: "#fff" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 80 }}
        >
          <div>
            <p className="mono" style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 16 }}>Browse</p>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 500, letterSpacing: "-0.02em" }}>What to watch</h2>
          </div>
          <p className="mono" style={{ fontSize: 12, color: "#888", maxWidth: 280, lineHeight: 1.7, marginTop: 32 }}>
            Thousands of titles across every genre. Something for everyone, updated daily.
          </p>
        </motion.div>

        <div>
          {categories.map((s, i) => (
            <motion.a
              key={s.id}
              href="#contact"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{
                display: "grid", gridTemplateColumns: "60px 1fr 1.5fr auto 40px",
                gap: 16, padding: "28px 16px", borderTop: "1px solid #e5e5e5",
                alignItems: "center", textDecoration: "none", color: "inherit",
                transition: "background 0.2s", borderRadius: 8, cursor: "pointer",
              }}
              whileHover={{ backgroundColor: "#f7f7f7" }}
            >
              <span className="mono" style={{ fontSize: 11, color: "#ccc" }}>{s.id}</span>
              <h3 style={{ fontSize: 17, fontWeight: 500 }}>{s.title}</h3>
              <p className="mono" style={{ fontSize: 11, color: "#888", lineHeight: 1.6 }}>{s.desc}</p>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {s.tags.map((t) => (
                  <span key={t} className="mono" style={{ fontSize: 10, color: "#888", border: "1px solid #e5e5e5", borderRadius: 999, padding: "4px 10px" }}>{t}</span>
                ))}
              </div>
              <span className="mono" style={{ fontSize: 14, color: "#ccc", textAlign: "right" }}>&rarr;</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
