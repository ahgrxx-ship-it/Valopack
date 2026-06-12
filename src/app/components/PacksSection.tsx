import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart, Star, Check } from "lucide-react";

const packs = [
  {
    id: "ion",
    name: "Pack Ion",
    colors: ["#5bc0f8", "#0d2d4a"],
    accentColor: "#5bc0f8",
    includes: ["Vandal", "Sheriff", "Knife"],
    price: 40,
    badge: "Popular",
    rating: 4.9,
    sold: 1240,
  },
  {
    id: "prime",
    name: "Pack Prime",
    colors: ["#D4AF37", "#1a1200"],
    accentColor: "#D4AF37",
    includes: ["Vandal", "Classic", "Karambit"],
    price: 40,
    badge: "Bestseller",
    rating: 5.0,
    sold: 2180,
    featured: true,
  },
  {
    id: "reaver",
    name: "Pack Reaver",
    colors: ["#9b59b6", "#1a0530"],
    accentColor: "#9b59b6",
    includes: ["Vandal", "Sheriff", "Dagger"],
    price: 40,
    badge: "Dark",
    rating: 4.8,
    sold: 980,
  },
  {
    id: "glitchpop",
    name: "Pack Glitchpop",
    colors: ["#00f5d4", "#ff006e"],
    accentColor: "#00f5d4",
    includes: ["Vandal", "Classic", "Knife"],
    price: 40,
    badge: "Neon",
    rating: 4.9,
    sold: 1560,
  },
];

export function PacksSection({ onAddToCart, onCheckout }: { onAddToCart: (item: { id: string; name: string; price: number; color: string }) => void; onCheckout: () => void }) {
  return (
    <section
      id="packs"
      style={{
        padding: "6rem 2rem",
        background: "linear-gradient(180deg, #070B14 0%, #0B1020 50%, #070B14 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient glow */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "800px",
        height: "400px",
        background: "radial-gradient(ellipse, rgba(255,70,85,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <span style={{
            display: "inline-block",
            background: "rgba(255,70,85,0.1)",
            border: "1px solid rgba(255,70,85,0.3)",
            color: "#FF4655",
            padding: "0.3rem 1rem",
            borderRadius: "100px",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 600,
            fontSize: "0.7rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: "1.25rem",
          }}>
            Colección Exclusiva
          </span>
          <h2 style={{
            color: "#ffffff",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            margin: "0 0 0.5rem 0",
            letterSpacing: "-0.02em",
          }}>
            PACKS DESTACADOS
          </h2>
          {/* Animated underline */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "1rem" }}>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ height: "3px", background: "#FF4655", borderRadius: "100px" }}
            />
          </div>
          <p style={{
            color: "#9CA3AF",
            fontFamily: "'Inter', sans-serif",
            maxWidth: "500px",
            margin: "0 auto",
            lineHeight: 1.7,
          }}>
            Todos los packs incluyen las mejores skins de la temporada con entrega inmediata.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.5rem" }} className="packs-grid">
          {packs.map((pack, i) => (
            <PackCard key={pack.id} pack={pack} index={i} onAddToCart={onAddToCart} onCheckout={onCheckout} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .packs-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .packs-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function PackCard({ pack, index, onAddToCart, onCheckout }: { pack: typeof packs[0]; index: number; onAddToCart: (item: { id: string; name: string; price: number; color: string }) => void; onCheckout: () => void }) {
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart({ id: `${pack.id}-${Date.now()}`, name: pack.name, price: pack.price, color: pack.accentColor });
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onCheckout();
    }, 900);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "rgba(13,21,38,0.8)",
        backdropFilter: "blur(20px)",
        border: `1px solid ${hovered ? pack.accentColor + "50" : "rgba(255,255,255,0.07)"}`,
        borderRadius: "20px",
        overflow: "hidden",
        transition: "all 0.3s ease",
        boxShadow: hovered ? `0 0 40px ${pack.accentColor}25, 0 20px 60px rgba(0,0,0,0.4)` : "0 10px 40px rgba(0,0,0,0.3)",
        transform: hovered ? "translateY(-6px) scale(1.02)" : "translateY(0) scale(1)",
        position: "relative",
      }}
    >
      {pack.featured && (
        <div style={{
          position: "absolute",
          top: "1rem",
          right: "1rem",
          zIndex: 10,
          background: "#FF4655",
          color: "#fff",
          padding: "3px 10px",
          borderRadius: "100px",
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: "0.6rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}>
          ⭐ Más vendido
        </div>
      )}

      {/* Pack image area */}
      <div style={{
        height: "180px",
        background: `linear-gradient(135deg, ${pack.colors[1]} 0%, ${pack.colors[0]}30 100%)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Glow */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 60%, ${pack.accentColor}20 0%, transparent 70%)`,
          transition: "opacity 0.3s",
          opacity: hovered ? 1 : 0.5,
        }} />

        {/* Weapon silhouettes */}
        <svg viewBox="0 0 200 100" style={{ width: "85%", position: "relative", zIndex: 1 }} fill="none">
          {/* Main rifle */}
          <rect x="10" y="40" width="150" height="14" rx="5" fill={pack.accentColor} opacity="0.85" />
          <rect x="20" y="36" width="50" height="20" rx="3" fill={pack.accentColor} opacity="0.6" />
          <rect x="120" y="33" width="40" height="22" rx="4" fill={pack.accentColor} opacity="0.7" />
          <rect x="55" y="42" width="65" height="8" rx="2" fill={pack.accentColor} opacity="0.4" />
          <rect x="158" y="41" width="30" height="10" rx="2" fill={pack.accentColor} opacity="0.5" />
          <rect x="28" y="54" width="14" height="18" rx="3" fill={pack.accentColor} opacity="0.6" />
          {/* Small pistol */}
          <rect x="5" y="65" width="45" height="9" rx="3" fill={pack.accentColor} opacity="0.4" />
          <rect x="10" y="62" width="18" height="14" rx="2" fill={pack.accentColor} opacity="0.3" />
          {/* Knife */}
          <polygon points="170,25 185,20 188,28 172,30" fill={pack.accentColor} opacity="0.5" />
          <rect x="165" y="27" width="5" height="6" rx="1" fill={pack.accentColor} opacity="0.4" />
          {/* Badge top-left */}
        </svg>

        {/* Badge */}
        <div style={{
          position: "absolute",
          top: "0.75rem",
          left: "0.75rem",
          background: `${pack.accentColor}22`,
          border: `1px solid ${pack.accentColor}44`,
          color: pack.accentColor,
          padding: "3px 10px",
          borderRadius: "100px",
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: "0.6rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}>
          {pack.badge}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "1.25rem" }}>
        {/* Rating */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.3rem", marginBottom: "0.5rem" }}>
          <Star size={12} fill="#FF4655" color="#FF4655" />
          <span style={{ color: "#FF4655", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.75rem" }}>{pack.rating}</span>
          <span style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif", fontSize: "0.7rem" }}>({pack.sold.toLocaleString()} vendidos)</span>
        </div>

        <h3 style={{
          color: "#ffffff",
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: "1.1rem",
          margin: "0 0 0.5rem 0",
        }}>
          {pack.name}
        </h3>

        {/* Includes */}
        <div style={{ display: "flex", gap: "0.4rem", marginBottom: "1rem", flexWrap: "wrap" }}>
          {pack.includes.map((item) => (
            <span key={item} style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "#9CA3AF",
              padding: "2px 8px",
              borderRadius: "6px",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.65rem",
              fontWeight: 500,
            }}>
              {item}
            </span>
          ))}
        </div>

        {/* Price & button */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem" }}>
          <span style={{
            color: "#FF4655",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 800,
            fontSize: "1.6rem",
          }}>
            40€
          </span>
          <div style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif", fontSize: "0.7rem" }}>
            Entrega inmediata
          </div>
        </div>

        <motion.button
          whileHover={{ scale: added ? 1 : 1.03, boxShadow: added ? "0 0 20px rgba(34,197,94,0.4)" : "0 0 20px rgba(255,70,85,0.4)" }}
          whileTap={{ scale: 0.97 }}
          onClick={handleAdd}
          style={{
            width: "100%",
            background: added ? "#16a34a" : "#FF4655",
            color: "#ffffff",
            border: "none",
            borderRadius: "10px",
            padding: "0.75rem",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            fontSize: "0.9rem",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
            letterSpacing: "0.03em",
            transition: "background 0.3s",
          }}
        >
          <AnimatePresence mode="wait">
            {added ? (
              <motion.span key="check" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Check size={16} /> ¡Añadido!
              </motion.span>
            ) : (
              <motion.span key="cart" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <ShoppingCart size={16} /> Comprar
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.div>
  );
}
