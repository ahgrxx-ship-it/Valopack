import { useState } from "react";
import { motion } from "motion/react";
import { Shield, Zap, Headphones, CheckCircle } from "lucide-react";

const benefits = [
  { icon: Shield, label: "100% Seguro" },
  { icon: Zap, label: "Entrega Rápida" },
  { icon: Headphones, label: "Soporte 24/7" },
  { icon: CheckCircle, label: "Garantía Premium" },
];

export function HeroSection({ onShopNow }: { onShopNow?: () => void }) {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: "80px",
        background: "linear-gradient(135deg, #070B14 0%, #0B1020 50%, #100a14 100%)",
      }}
    >
      {/* Background grid pattern */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "linear-gradient(rgba(255,70,85,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,70,85,0.04) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        pointerEvents: "none",
      }} />

      {/* Red ambient glow top-right */}
      <div style={{
        position: "absolute",
        top: "-20%",
        right: "-10%",
        width: "600px",
        height: "600px",
        background: "radial-gradient(circle, rgba(255,70,85,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      {/* Red ambient glow bottom-left */}
      <div style={{
        position: "absolute",
        bottom: "-10%",
        left: "-10%",
        width: "400px",
        height: "400px",
        background: "radial-gradient(circle, rgba(255,70,85,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1400px", margin: "0 auto", width: "100%", padding: "4rem 2rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="hero-grid">
        {/* Left column */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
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
              fontSize: "0.75rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: "1.5rem",
            }}>
              ✦ Tienda Oficial de Skins
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 800,
              lineHeight: 1.05,
              margin: "0 0 1.5rem 0",
              letterSpacing: "-0.02em",
            }}
            className="hero-title"
          >
            <span style={{ color: "#ffffff", display: "block" }}>PACKS DE</span>
            <span style={{ color: "#ffffff", display: "block" }}>SKINS DE</span>
            <span style={{ color: "#FF4655", display: "block", textShadow: "0 0 60px rgba(255,70,85,0.4)" }}>VALORANT</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            style={{
              color: "#9CA3AF",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              lineHeight: 1.7,
              marginBottom: "2.5rem",
              maxWidth: "480px",
            }}
            className="hero-desc"
          >
            Consigue los mejores packs de skins al mejor precio. 100% seguros y rápidos.
          </motion.p>

          {/* Price card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              display: "inline-block",
              background: "rgba(13,21,38,0.8)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,70,85,0.2)",
              borderRadius: "16px",
              padding: "1.5rem 2rem",
              marginBottom: "2.5rem",
              boxShadow: "0 0 40px rgba(255,70,85,0.1), inset 0 1px 0 rgba(255,255,255,0.05)",
            }}
          >
            <div style={{ color: "#9CA3AF", fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
              PRECIO ÚNICO
            </div>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "0.25rem" }}>
              <span style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "1.5rem", marginTop: "0.5rem" }}>€</span>
              <span style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 900, fontSize: "5rem", lineHeight: 1 }}>40</span>
            </div>
          </motion.div>

          {/* Benefits row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}
          >
            {benefits.map(({ icon: Icon, label }) => (
              <BenefitItem key={label} Icon={Icon} label={label} />
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{ display: "flex", gap: "1rem", marginTop: "2.5rem", flexWrap: "wrap" }}
          >
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(255,70,85,0.6)" }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: "#FF4655",
                color: "#ffffff",
                border: "none",
                borderRadius: "10px",
                padding: "1rem 2.5rem",
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                fontSize: "1rem",
                cursor: "pointer",
                letterSpacing: "0.04em",
              }}
            >
              Comprar Ahora
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04, borderColor: "rgba(255,70,85,0.6)" }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: "transparent",
                color: "#D9D9D9",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: "10px",
                padding: "1rem 2.5rem",
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 600,
                fontSize: "1rem",
                cursor: "pointer",
                transition: "border-color 0.2s",
              }}
            >
              Ver Packs
            </motion.button>
          </motion.div>
        </div>

        {/* Right column — weapon showcase */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "500px" }}
        >
          {/* Large Valorant emblem background */}
          <div style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}>
            <svg viewBox="0 0 400 400" style={{ width: "80%", maxWidth: "380px", opacity: 0.06 }} fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="200,20 380,110 380,290 200,380 20,290 20,110" fill="#FF4655" />
              <polygon points="200,60 340,135 340,265 200,340 60,265 60,135" fill="none" stroke="#FF4655" strokeWidth="4" />
              <line x1="200" y1="20" x2="200" y2="380" stroke="#FF4655" strokeWidth="3" />
              <line x1="20" y1="110" x2="380" y2="290" stroke="#FF4655" strokeWidth="3" />
              <line x1="380" y1="110" x2="20" y2="290" stroke="#FF4655" strokeWidth="3" />
            </svg>
          </div>

          {/* Glow behind weapons */}
          <div style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "300px",
            height: "300px",
            background: "radial-gradient(circle, rgba(255,70,85,0.2) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />

          {/* Platform */}
          <div style={{
            position: "absolute",
            bottom: "60px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "280px",
            height: "20px",
            background: "linear-gradient(180deg, rgba(255,70,85,0.3) 0%, transparent 100%)",
            borderRadius: "50%",
            filter: "blur(10px)",
          }} />

          {/* Weapon cards */}
          <div style={{ position: "relative", width: "100%", height: "460px" }}>
            {/* Tertiary weapon — top left */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              style={{
                position: "absolute",
                top: "20px",
                left: "0",
                width: "200px",
                background: "rgba(13,21,38,0.7)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "16px",
                padding: "1rem",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
              }}
            >
              <WeaponCard name="Prime Vandal" tag="Prime" colors={["#C0C0C0", "#1a1a2e"]} badge="SILVER" />
            </motion.div>

            {/* Main weapon — center */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: "absolute",
                top: "80px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "240px",
                background: "rgba(13,21,38,0.85)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255,70,85,0.35)",
                borderRadius: "20px",
                padding: "1.5rem",
                boxShadow: "0 0 60px rgba(255,70,85,0.2), 0 30px 80px rgba(0,0,0,0.6)",
                zIndex: 10,
              }}
            >
              <WeaponCard name="Reaver Vandal" tag="Reaver" colors={["#FF4655", "#1a0610"]} badge="LEGENDARY" featured />
            </motion.div>

            {/* Secondary weapon — top right */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              style={{
                position: "absolute",
                top: "30px",
                right: "0",
                width: "190px",
                background: "rgba(13,21,38,0.7)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(212,175,55,0.25)",
                borderRadius: "16px",
                padding: "1rem",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 20px rgba(212,175,55,0.08)",
              }}
            >
              <WeaponCard name="Ion Sheriff" tag="Ion" colors={["#D4AF37", "#0a0a1a"]} badge="GOLD" />
            </motion.div>

            {/* Stats bottom */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              style={{
                position: "absolute",
                bottom: "0",
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                gap: "1.5rem",
                background: "rgba(7,11,20,0.8)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255,70,85,0.15)",
                borderRadius: "100px",
                padding: "0.75rem 1.5rem",
                whiteSpace: "nowrap",
              }}
            >
              {[["500+", "Skins"], ["4.9★", "Rating"], ["10K+", "Clientes"]].map(([val, lbl]) => (
                <div key={lbl} style={{ textAlign: "center" }}>
                  <div style={{ color: "#FF4655", fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "0.9rem" }}>{val}</div>
                  <div style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", letterSpacing: "0.05em" }}>{lbl}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .hero-title { font-size: 3rem !important; }
          .hero-desc { font-size: 1rem !important; }
        }
        @media (min-width: 901px) {
          .hero-title { font-size: 4.5rem; }
          .hero-desc { font-size: 1.1rem; }
        }
      `}</style>
    </section>
  );
}

function BenefitItem({ Icon, label }: { Icon: React.ElementType; label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "default", transition: "color 0.2s" }}
    >
      <Icon size={16} color={hovered ? "#FF4655" : "#9CA3AF"} style={{ transition: "color 0.2s", flexShrink: 0 }} />
      <span style={{ color: hovered ? "#FF4655" : "#9CA3AF", fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: "0.8rem", transition: "color 0.2s", whiteSpace: "nowrap" }}>
        {label}
      </span>
    </div>
  );
}

function WeaponCard({ name, tag, colors, badge, featured = false }: {
  name: string;
  tag: string;
  colors: string[];
  badge: string;
  featured?: boolean;
}) {
  return (
    <div>
      {/* Weapon visual */}
      <div style={{
        width: "100%",
        aspectRatio: "16/9",
        background: `linear-gradient(135deg, ${colors[1]} 0%, ${colors[0]}22 100%)`,
        borderRadius: "12px",
        marginBottom: "0.75rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Weapon silhouette */}
        <svg viewBox="0 0 120 50" style={{ width: "85%", opacity: 0.9 }} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Vandal-style rifle silhouette */}
          <rect x="5" y="20" width="90" height="8" rx="3" fill={colors[0]} opacity="0.9" />
          <rect x="10" y="18" width="30" height="12" rx="2" fill={colors[0]} opacity="0.7" />
          <rect x="70" y="16" width="25" height="14" rx="3" fill={colors[0]} opacity="0.8" />
          <rect x="30" y="22" width="40" height="4" rx="1" fill={colors[0]} opacity="0.5" />
          <rect x="95" y="21" width="18" height="6" rx="1" fill={colors[0]} opacity="0.6" />
          <rect x="15" y="28" width="8" height="10" rx="2" fill={colors[0]} opacity="0.7" />
          <rect x="40" y="17" width="4" height="6" rx="1" fill={colors[0]} opacity="0.4" />
          <rect x="55" y="17" width="4" height="6" rx="1" fill={colors[0]} opacity="0.4" />
          {featured && (
            <ellipse cx="60" cy="24" rx="50" ry="12" fill={colors[0]} opacity="0.05" />
          )}
        </svg>
        {featured && (
          <div style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at 50% 50%, ${colors[0]}20 0%, transparent 70%)`,
          }} />
        )}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: featured ? "0.9rem" : "0.8rem" }}>{name}</div>
          <div style={{ color: colors[0], fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: "0.65rem", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "1px" }}>{tag} Collection</div>
        </div>
        <span style={{
          background: `${colors[0]}22`,
          border: `1px solid ${colors[0]}44`,
          color: colors[0],
          padding: "2px 8px",
          borderRadius: "100px",
          fontSize: "0.55rem",
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          letterSpacing: "0.08em",
        }}>
          {badge}
        </span>
      </div>
    </div>
  );
}
