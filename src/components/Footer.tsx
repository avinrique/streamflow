"use client";

const links: Record<string, string[]> = {
  Browse: ["Movies", "TV Series", "Originals", "Live Sports", "Documentaries"],
  Company: ["About", "Careers", "Blog", "Press", "Investors"],
  Support: ["Help Center", "Contact", "FAQs", "Account", "Devices"],
  Legal: ["Privacy", "Terms", "Cookies", "Content Policy"],
};

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid #e5e5e5", background: "#fff" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ padding: "64px 0", display: "grid", gridTemplateColumns: "1.5fr repeat(4, 1fr)", gap: 40 }}>
          <div>
            <p className="mono" style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em", display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <span style={{ width: 8, height: 8, borderRadius: 4, background: "#111", display: "inline-block" }} />
              StreamFlow
            </p>
            <p className="mono" style={{ fontSize: 11, color: "#888", lineHeight: 1.7 }}>
              Stories without boundaries.<br />Stream anytime, anywhere.
            </p>
          </div>
          {Object.entries(links).map(([cat, items]) => (
            <div key={cat}>
              <p className="mono" style={{ fontSize: 10, color: "#ccc", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 16 }}>{cat}</p>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {items.map((l) => (
                  <li key={l}>
                    <a href="#" className="mono" style={{ fontSize: 11, color: "#888", textDecoration: "none", transition: "color 0.2s" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#111")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}
                    >{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ padding: "24px 0", borderTop: "1px solid #e5e5e5", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p className="mono" style={{ fontSize: 10, color: "#bbb" }}>&copy; 2026 StreamFlow. All rights reserved.</p>
          <p className="mono" style={{ fontSize: 10, color: "#bbb" }}>Available in 190+ countries.</p>
        </div>
      </div>
    </footer>
  );
}
