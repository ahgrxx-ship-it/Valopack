import { motion } from "motion/react";

const steps = [
  {
    num: "01",
    title: "Elige tu pack",
    desc: "Navega por nuestra colección y selecciona el pack de skins que más te guste.",
  },
  {
    num: "02",
    title: "Realiza el pago",
    desc: "Paga de forma segura con tarjeta, PayPal o cualquier método de pago disponible.",
  },
  {
    num: "03",
    title: "Recibe tus skins",
    desc: "En minutos recibirás acceso a tu cuenta con las skins ya aplicadas. ¡A jugar!",
  },
];

export function HowItWorks() {
  return (
    <section
      style={{
        padding: "6rem 2rem",
        background: "#070B14",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{
        position: "absolute",
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "600px",
        height: "300px",
        background: "radial-gradient(ellipse, rgba(255,70,85,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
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
            Simple y rápido
          </span>
          <h2 style={{
            color: "#ffffff",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            margin: "0 0 0.5rem 0",
            letterSpacing: "-0.02em",
          }}>
            CÓMO FUNCIONA
          </h2>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ height: "3px", background: "#FF4655", borderRadius: "100px" }}
            />
          </div>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2rem", position: "relative" }} className="steps-grid">
          {/* Connector line */}
          <div style={{
            position: "absolute",
            top: "3rem",
            left: "calc(16.67% + 1rem)",
            right: "calc(16.67% + 1rem)",
            height: "1px",
            background: "linear-gradient(90deg, rgba(255,70,85,0.5), rgba(255,70,85,0.2), rgba(255,70,85,0.5))",
            pointerEvents: "none",
          }} className="connector" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              style={{
                textAlign: "center",
                padding: "2rem 1.5rem",
                background: "rgba(13,21,38,0.5)",
                border: "1px solid rgba(255,70,85,0.1)",
                borderRadius: "20px",
                position: "relative",
              }}
            >
              <div style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #FF4655, #cc1a28)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1.5rem",
                boxShadow: "0 0 30px rgba(255,70,85,0.4)",
                position: "relative",
                zIndex: 1,
              }}>
                <span style={{ color: "#fff", fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "0.95rem" }}>{step.num}</span>
              </div>
              <h3 style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.1rem", margin: "0 0 0.75rem 0" }}>
                {step.title}
              </h3>
              <p style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif", lineHeight: 1.7, margin: 0 }}>
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .steps-grid { grid-template-columns: 1fr !important; }
          .connector { display: none !important; }
        }
      `}</style>
    </section>
  );
}
