"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);

  const inputStyle: React.CSSProperties = {
    width: "100%", borderBottom: "1px solid #e5e5e5", paddingBottom: 12,
    fontSize: 14, outline: "none", background: "transparent", color: "#111", transition: "border-color 0.2s",
  };

  return (
    <section id="contact" ref={ref} style={{ padding: "128px 0", background: "#fff" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
            <p className="mono" style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 16 }}>Join StreamFlow</p>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 500, letterSpacing: "-0.02em", marginBottom: 32 }}>
              Start your free<br />trial today
            </h2>
            <p className="mono" style={{ fontSize: 12, color: "#888", lineHeight: 1.7, maxWidth: 360, marginBottom: 48 }}>
              7 days free, cancel anytime. No credit card required to start. Join millions of viewers worldwide.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {[
                { label: "Email", val: "hello@streamflow.com" },
                { label: "Support", val: "24/7 Live Chat" },
                { label: "Devices", val: "TV, Phone, Tablet, Laptop, Console" },
              ].map((c) => (
                <div key={c.label}>
                  <p className="mono" style={{ fontSize: 10, color: "#ccc", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>{c.label}</p>
                  <p style={{ fontSize: 14, fontWeight: 500 }}>{c.val}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.15 }}>
            {submitted ? (
              <div style={{ border: "1px solid #e5e5e5", borderRadius: 16, padding: 48, textAlign: "center", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: 48, height: 48, borderRadius: 24, border: "2px solid #111", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 500, marginBottom: 12 }}>Welcome to StreamFlow!</h3>
                <p className="mono" style={{ fontSize: 12, color: "#888", lineHeight: 1.6, maxWidth: 280 }}>Check your inbox for login details. Your free trial starts now.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
                  <div>
                    <label className="mono" style={{ fontSize: 10, color: "#888", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 8 }}>Full Name</label>
                    <input type="text" required placeholder="John Doe" style={inputStyle} onFocus={(e) => e.currentTarget.style.borderBottomColor = "#111"} onBlur={(e) => e.currentTarget.style.borderBottomColor = "#e5e5e5"} />
                  </div>
                  <div>
                    <label className="mono" style={{ fontSize: 10, color: "#888", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 8 }}>Email</label>
                    <input type="email" required placeholder="john@example.com" style={inputStyle} onFocus={(e) => e.currentTarget.style.borderBottomColor = "#111"} onBlur={(e) => e.currentTarget.style.borderBottomColor = "#e5e5e5"} />
                  </div>
                </div>
                <div>
                  <label className="mono" style={{ fontSize: 10, color: "#888", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 8 }}>Preferred Plan</label>
                  <select required defaultValue="" style={{ ...inputStyle, appearance: "none", cursor: "pointer", color: "#aaa", border: "none", borderBottom: "1px solid #e5e5e5" }}>
                    <option value="" disabled>Select a plan</option>
                    <option value="basic" style={{ color: "#111" }}>Basic — $6.99/mo</option>
                    <option value="standard" style={{ color: "#111" }}>Standard — $12.99/mo</option>
                    <option value="premium" style={{ color: "#111" }}>Premium — $19.99/mo</option>
                  </select>
                </div>
                <div>
                  <label className="mono" style={{ fontSize: 10, color: "#888", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 8 }}>What do you watch most?</label>
                  <input type="text" placeholder="Movies, Anime, Sports..." style={inputStyle} onFocus={(e) => e.currentTarget.style.borderBottomColor = "#111"} onBlur={(e) => e.currentTarget.style.borderBottomColor = "#e5e5e5"} />
                </div>
                <button
                  type="submit"
                  className="mono"
                  style={{ fontSize: 13, background: "#111", color: "#fff", width: "100%", padding: "16px 0", borderRadius: 999, border: "none", cursor: "pointer", marginTop: 8, transition: "background 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#333")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "#111")}
                >
                  Start Free Trial &rarr;
                </button>
                <p className="mono" style={{ fontSize: 10, color: "#bbb", textAlign: "center" }}>
                  7 days free. Cancel anytime. No credit card required.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
