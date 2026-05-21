import { useEffect, useRef, useState } from "react";

const screens = [
  { id: "a", label: "A" },
  { id: "b", label: "B" },
  { id: "c", label: "C" },
];

const Index = () => {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observers = refs.current.map((el, i) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(i); },
        { threshold: 0.5 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  const scrollTo = (i: number) => {
    refs.current[i]?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      {/* Nav */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        display: "flex", justifyContent: "center", gap: "2rem",
        padding: "1.25rem 0",
        background: "rgba(255,255,255,0.72)",
        backdropFilter: "saturate(180%) blur(20px)",
        WebkitBackdropFilter: "saturate(180%) blur(20px)",
        borderBottom: "1px solid rgba(0,0,0,0.06)",
      }}>
        {screens.map((s, i) => (
          <button key={s.id} onClick={() => scrollTo(i)} style={{
            background: "none", border: "none", cursor: "pointer",
            fontSize: "0.8125rem", fontWeight: 400, letterSpacing: "0.02em",
            color: active === i ? "#1d1d1f" : "#6e6e73",
            transition: "color 0.25s ease", padding: "0 0.25rem",
          }}>
            {s.label}
          </button>
        ))}
      </nav>

      {/* Screens */}
      {screens.map((s, i) => (
        <section
          key={s.id}
          ref={(el) => { refs.current[i] = el; }}
          style={{
            height: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
            background: i % 2 === 0 ? "#f5f5f7" : "#ffffff",
          }}
        >
          <h1 style={{
            fontSize: "clamp(6rem, 20vw, 16rem)",
            fontWeight: 700, letterSpacing: "-0.04em",
            color: "#1d1d1f", margin: 0, lineHeight: 1, userSelect: "none",
            opacity: 0,
            animation: `fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 0.15}s forwards`,
          }}>
            {s.label}
          </h1>
        </section>
      ))}

      {/* Dot indicators */}
      <div style={{
        position: "fixed", bottom: "2rem", left: "50%", transform: "translateX(-50%)",
        display: "flex", gap: "0.4rem", zIndex: 100,
      }}>
        {screens.map((_, i) => (
          <button key={i} onClick={() => scrollTo(i)} style={{
            width: active === i ? "1.25rem" : "0.375rem",
            height: "0.375rem", borderRadius: "9999px",
            background: active === i ? "#1d1d1f" : "#c7c7cc",
            border: "none", cursor: "pointer", padding: 0,
            transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)",
          }} />
        ))}
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        html { scroll-snap-type: y mandatory; }
        section { scroll-snap-align: start; }
        * { box-sizing: border-box; }
        body { margin: 0; overflow-x: hidden; }
      `}</style>
    </div>
  );
};

export default Index;
