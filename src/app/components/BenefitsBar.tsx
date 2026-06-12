import { useState } from "react";
import { motion } from "motion/react";
import { ShieldCheck, CreditCard, Clock, Star } from "lucide-react";

const benefits = [
  { icon: ShieldCheck, text: "Sin riesgos de ban" },
  { icon: CreditCard, text: "Métodos de pago seguros" },
  { icon: Clock, text: "Entrega en minutos" },
  { icon: Star, text: "Miles de clientes satisfechos" },
];

export function BenefitsBar() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={{
        background: "#0d1526",
        borderTop: "1px solid rgba(255,70,85,0.1)",
        borderBottom: "1px solid rgba(255,70,85,0.1)",
        padding: "1.5rem 2rem",
      }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto", display: "flex", justifyContent: "space-around", alignItems: "center", flexWrap: "wrap", gap: "1.5rem" }} className="benefits-bar">
        {benefits.map(({ icon: Icon, text }, i) => (
          <BenefitBlock key={i} Icon={Icon} text={text} />
        ))}
      </div>
    </motion.section>
  );
}

function BenefitBlock({ Icon, text }: { Icon: React.ElementType; text: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        cursor: "default",
        transition: "transform 0.2s",
        transform: hovered ? "translateY(-2px)" : "none",
      }}
    >
      <div style={{
        width: "40px",
        height: "40px",
        borderRadius: "10px",
        background: hovered ? "rgba(255,70,85,0.15)" : "rgba(255,255,255,0.05)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "background 0.2s",
        flexShrink: 0,
      }}>
        <Icon size={18} color={hovered ? "#FF4655" : "#D9D9D9"} style={{ transition: "color 0.2s" }} />
      </div>
      <span style={{
        color: hovered ? "#FF4655" : "#D9D9D9",
        fontFamily: "'Poppins', sans-serif",
        fontWeight: 600,
        fontSize: "0.85rem",
        transition: "color 0.2s",
        whiteSpace: "nowrap",
      }}>
        {text}
      </span>
    </div>
  );
}
