"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const plans = [
  {
    name: "Basic",
    price: "$6.99",
    period: "/month",
    features: ["720p Streaming", "1 Device", "Limited Library", "Ads Supported", "No Downloads"],
    highlighted: false,
  },
  {
    name: "Standard",
    price: "$12.99",
    period: "/month",
    features: ["1080p Full HD", "3 Devices", "Full Library", "Ad-Free", "Downloads (20)"],
    highlighted: true,
  },
  {
    name: "Premium",
    price: "$19.99",
    period: "/month",
    features: ["4K HDR + Dolby Atmos", "5 Devices", "Full Library + Originals Early Access", "Ad-Free", "Unlimited Downloads"],
    highlighted: false,
  },
];

export default function Calculator() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [annual, setAnnual] = useState(false);

  return (
    <section id="calculator" ref={ref} style={{ padding: "128px 0", background: "#fff" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 64 }}
        >
          <p className="mono" style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 16 }}>Plans</p>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 500, letterSpacing: "-0.02em", marginBottom: 24 }}>Choose your plan</h2>

          {/* Toggle */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span className="mono" style={{ fontSize: 12, color: annual ? "#aaa" : "#111" }}>Monthly</span>
            <div
              onClick={() => setAnnual(!annual)}
              style={{
                width: 44, height: 24, borderRadius: 12, background: annual ? "#111" : "#e5e5e5",
                cursor: "pointer", position: "relative", transition: "background 0.2s",
              }}
            >
              <div style={{
                width: 18, height: 18, borderRadius: 9, background: "#fff",
                position: "absolute", top: 3, left: annual ? 23 : 3,
                transition: "left 0.2s",
              }} />
            </div>
            <span className="mono" style={{ fontSize: 12, color: annual ? "#111" : "#aaa" }}>
              Annual <span style={{ color: "#10b981", fontSize: 10 }}>Save 20%</span>
            </span>
          </div>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {plans.map((plan, i) => {
            const basePrice = parseFloat(plan.price.replace("$", ""));
            const displayPrice = annual ? (basePrice * 0.8).toFixed(2) : basePrice.toFixed(2);

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                style={{
                  border: plan.highlighted ? "2px solid #111" : "1px solid #e5e5e5",
                  borderRadius: 16, padding: 40,
                  position: "relative",
                  background: plan.highlighted ? "#fafafa" : "#fff",
                }}
              >
                {plan.highlighted && (
                  <span className="mono" style={{
                    position: "absolute", top: -12, left: 24,
                    background: "#111", color: "#fff", fontSize: 10,
                    padding: "4px 12px", borderRadius: 999,
                    textTransform: "uppercase", letterSpacing: "0.1em",
                  }}>
                    Most Popular
                  </span>
                )}

                <h3 style={{ fontSize: 20, fontWeight: 500, marginBottom: 16 }}>{plan.name}</h3>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 8 }}>
                  <span style={{ fontSize: 40, fontWeight: 600, letterSpacing: "-0.03em" }}>${displayPrice}</span>
                  <span className="mono" style={{ fontSize: 12, color: "#888" }}>/{annual ? "month, billed annually" : "month"}</span>
                </div>
                {annual && (
                  <p className="mono" style={{ fontSize: 11, color: "#10b981", marginBottom: 8 }}>
                    ${(parseFloat(displayPrice) * 12).toFixed(2)}/year — Save ${(basePrice * 12 * 0.2).toFixed(2)}
                  </p>
                )}

                <div style={{ borderTop: "1px solid #e5e5e5", marginTop: 24, paddingTop: 24 }}>
                  <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 14 }}>
                    {plan.features.map((f) => (
                      <li key={f} className="mono" style={{ fontSize: 12, color: "#666", display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ width: 16, height: 16, borderRadius: 8, border: "1px solid #ddd", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, flexShrink: 0 }}>
                          &#10003;
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  className="mono"
                  style={{
                    display: "block", textAlign: "center", marginTop: 32,
                    padding: "14px 0", borderRadius: 999, fontSize: 13,
                    textDecoration: "none", transition: "all 0.2s",
                    background: plan.highlighted ? "#111" : "transparent",
                    color: plan.highlighted ? "#fff" : "#111",
                    border: plan.highlighted ? "none" : "1px solid #e5e5e5",
                  }}
                  onMouseEnter={(e) => {
                    if (plan.highlighted) e.currentTarget.style.background = "#333";
                    else { e.currentTarget.style.background = "#111"; e.currentTarget.style.color = "#fff"; }
                  }}
                  onMouseLeave={(e) => {
                    if (plan.highlighted) e.currentTarget.style.background = "#111";
                    else { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#111"; }
                  }}
                >
                  Get {plan.name} &rarr;
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
