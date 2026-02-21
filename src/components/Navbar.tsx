"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "Browse", href: "#services" },
  { name: "How It Works", href: "#process" },
  { name: "Plans", href: "#calculator" },
  { name: "Join", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(250,250,250,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid #e5e5e5" : "1px solid transparent",
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "20px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a
          href="#hero"
          className="mono"
          style={{
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: "-0.01em",
            display: "flex",
            alignItems: "center",
            gap: 8,
            textDecoration: "none",
            color: "#111",
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: 4, background: "#111", display: "inline-block" }} />
          StreamFlow
        </a>

        <nav style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="mono"
              style={{ fontSize: 12, color: "#888", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#111")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="mono"
          style={{
            fontSize: 12,
            background: "#111",
            color: "#fff",
            padding: "10px 24px",
            borderRadius: 999,
            textDecoration: "none",
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#333")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#111")}
        >
          Start Watching &rarr;
        </a>
      </div>
    </motion.header>
  );
}
