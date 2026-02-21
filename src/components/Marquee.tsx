"use client";

const items = [
  "Movies", "TV Series", "Documentaries", "Anime",
  "Live Sports", "Originals", "Kids", "Music Videos",
  "Podcasts", "4K HDR",
];

export default function Marquee() {
  return (
    <div style={{ padding: "16px 0", borderBottom: "1px solid #e5e5e5", overflow: "hidden", background: "#fff" }}>
      <div style={{ display: "flex", whiteSpace: "nowrap", animation: "marquee 40s linear infinite" }}>
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="mono"
            style={{ margin: "0 40px", fontSize: 11, color: "#aaa", textTransform: "uppercase", letterSpacing: "0.15em", display: "flex", alignItems: "center", gap: 12 }}
          >
            <span style={{ width: 4, height: 4, borderRadius: 2, background: "#ccc", display: "inline-block" }} />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
