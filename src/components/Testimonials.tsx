"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  { quote: "I cancelled three other subscriptions after trying StreamFlow. The originals alone are worth the price. The 4K quality is stunning on my OLED.", name: "Alex Rivera", role: "Film Enthusiast", detail: "Premium Plan — 2 years" },
  { quote: "My kids are obsessed with the Kids section. The parental controls give me peace of mind, and I get my own watchlist for after bedtime. Win-win.", name: "Jessica Park", role: "Parent of Two", detail: "Standard Plan — 1 year" },
  { quote: "As someone who travels constantly for work, the offline downloads are a lifesaver. I always have something great to watch on the plane.", name: "David Okafor", role: "Business Consultant", detail: "Premium Plan — 6 months" },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" ref={ref} style={{ padding: "128px 0", background: "#fafafa" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ marginBottom: 80 }}>
          <p className="mono" style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 16 }}>Testimonials</p>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 500, letterSpacing: "-0.02em" }}>What viewers say</h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
              style={{ border: "1px solid #e5e5e5", borderRadius: 16, padding: 32, background: "#fff", transition: "box-shadow 0.3s" }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.04)")}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              <p style={{ fontSize: 15, lineHeight: 1.7, color: "#333", marginBottom: 32 }}>&ldquo;{t.quote}&rdquo;</p>
              <div style={{ paddingTop: 24, borderTop: "1px solid #f0f0f0" }}>
                <p style={{ fontSize: 14, fontWeight: 500 }}>{t.name}</p>
                <p className="mono" style={{ fontSize: 11, color: "#888", marginTop: 2 }}>{t.role}</p>
                <p className="mono" style={{ fontSize: 10, color: "#bbb", marginTop: 8 }}>{t.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
