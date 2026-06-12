import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "¿Es seguro comprar packs de skins aquí?",
    a: "Sí, 100%. Utilizamos métodos completamente seguros y sin ningún riesgo de ban para tu cuenta. Llevamos más de 3 años operando sin incidentes.",
  },
  {
    q: "¿Cuánto tarda la entrega?",
    a: "La entrega es prácticamente inmediata. Una vez confirmado el pago, recibirás acceso en menos de 5 minutos. En casos excepcionales puede tardar hasta 30 minutos.",
  },
  {
    q: "¿Qué métodos de pago aceptáis?",
    a: "Aceptamos tarjetas de crédito/débito (Visa, Mastercard), PayPal, Bizum y transferencia bancaria. Todos los pagos están protegidos con cifrado SSL.",
  },
  {
    q: "¿Tenéis garantía?",
    a: "Ofrecemos garantía premium en todos nuestros packs. Si hay algún problema, nuestro equipo de soporte te atenderá en menos de 24 horas.",
  },
  {
    q: "¿Funciona en todas las regiones de Valorant?",
    a: "Sí, nuestros packs son compatibles con todas las regiones: EU, NA, LATAM, BR, AP, KR y más.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      style={{
        padding: "6rem 2rem",
        background: "linear-gradient(180deg, #070B14 0%, #0B1020 100%)",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "3.5rem" }}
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
            Preguntas frecuentes
          </span>
          <h2 style={{
            color: "#ffffff",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            margin: "0 0 0.5rem 0",
            letterSpacing: "-0.02em",
          }}>
            FAQ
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

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              style={{
                background: "rgba(13,21,38,0.7)",
                backdropFilter: "blur(16px)",
                border: `1px solid ${openIndex === i ? "rgba(255,70,85,0.3)" : "rgba(255,255,255,0.07)"}`,
                borderRadius: "16px",
                overflow: "hidden",
                transition: "border-color 0.2s",
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                style={{
                  width: "100%",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "1.25rem 1.5rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "1rem",
                  textAlign: "left",
                }}
              >
                <span style={{
                  color: "#ffffff",
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                }}>
                  {faq.q}
                </span>
                <div style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  background: openIndex === i ? "#FF4655" : "rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "background 0.2s",
                }}>
                  {openIndex === i ? <Minus size={14} color="#fff" /> : <Plus size={14} color="#9CA3AF" />}
                </div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ overflow: "hidden" }}
                  >
                    <div style={{
                      padding: "0 1.5rem 1.25rem",
                      color: "#9CA3AF",
                      fontFamily: "'Inter', sans-serif",
                      lineHeight: 1.7,
                      fontSize: "0.9rem",
                    }}>
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
