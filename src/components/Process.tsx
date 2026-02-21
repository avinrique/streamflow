"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  { num: "01", title: "Create Account", desc: "Sign up in seconds with your email or social login. No credit card required to start your free trial." },
  { num: "02", title: "Choose Your Plan", desc: "Pick the plan that fits your lifestyle. Basic, Standard, or Premium — upgrade or cancel anytime." },
  { num: "03", title: "Set Up Profiles", desc: "Create up to 5 profiles with personalized recommendations, watchlists, and parental controls." },
  { num: "04", title: "Start Streaming", desc: "Watch instantly on your TV, phone, tablet, or laptop. Download titles to watch offline anywhere." },
];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="process" ref={ref} style={{ padding: "128px 0", background: "#fafafa" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ marginBottom: 80 }}>
          <p className="mono" style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 16 }}>How It Works</p>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 500, letterSpacing: "-0.02em" }}>Start in minutes</h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0 }}>
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
              style={{ padding: "0 28px", borderLeft: i > 0 ? "1px solid #e5e5e5" : "none" }}
            >
              <span className="mono" style={{ fontSize: 11, color: "#ccc", display: "block", marginBottom: 24 }}>{step.num}</span>
              <h3 style={{ fontSize: 18, fontWeight: 500, marginBottom: 16, letterSpacing: "-0.01em" }}>{step.title}</h3>
              <p className="mono" style={{ fontSize: 11, color: "#888", lineHeight: 1.7 }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
