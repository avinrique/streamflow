"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function ParallaxSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Large background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="text-[15vw] font-bold text-white/[0.02] whitespace-nowrap">
          LOANFLOW
        </span>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="glass-strong rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(0,212,255,0.1)_0%,transparent_70%)]" />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-sm font-semibold tracking-widest uppercase text-[#fbbf24] mb-6"
          >
            Limited Time Offer
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Get <span className="gradient-text-gold">0% Processing Fee</span>
            <br />
            on Your First Loan
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-[#94a3b8] max-w-lg mx-auto mb-10 text-lg"
          >
            Apply before March 31, 2026 and enjoy zero processing fees plus an
            additional 0.25% rate discount.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="#contact"
              className="px-10 py-4 rounded-2xl bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#050510] font-bold text-lg hover:shadow-[0_0_40px_rgba(251,191,36,0.3)] transition-all duration-300 hover:-translate-y-1"
            >
              Claim Offer
            </a>
            <a
              href="#calculator"
              className="px-10 py-4 rounded-2xl border border-[#fbbf24]/30 text-[#fbbf24] font-semibold text-lg hover:bg-[#fbbf24]/10 transition-all duration-300 hover:-translate-y-1"
            >
              Calculate Savings
            </a>
          </motion.div>

          {/* Timer-like badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
            className="flex justify-center gap-4 mt-10"
          >
            {[
              { value: "5.9%", label: "Min Rate" },
              { value: "$0", label: "Processing" },
              { value: "24h", label: "Approval" },
            ].map((item, i) => (
              <div
                key={i}
                className="px-5 py-3 rounded-xl bg-white/[0.03] border border-white/5"
              >
                <div className="text-lg font-bold text-[#fbbf24]">
                  {item.value}
                </div>
                <div className="text-xs text-[#94a3b8]">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
