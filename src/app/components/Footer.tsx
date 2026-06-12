import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Twitter, Instagram, Youtube, MessageCircle, X, ExternalLink, Mail, MapPin, Clock } from "lucide-react";

const navLinks = [
  { label: "Inicio", target: "inicio" },
  { label: "Packs", target: "packs" },
  { label: "Cómo funciona", target: "como-funciona" },
  { label: "FAQ", target: "faq" },
  { label: "Contacto", target: "contacto" },
];

const supportLinks = [
  { label: "Centro de ayuda", modal: "help" as const },
  { label: "Contacto directo", modal: "contact" as const },
  { label: "Discord", modal: "discord" as const },
  { label: "Estado del servicio", modal: "status" as const },
];

const legalLinks = [
  { label: "Términos de servicio", modal: "terms" as const },
  { label: "Política de privacidad", modal: "privacy" as const },
  { label: "Política de cookies", modal: "cookies" as const },
  { label: "Reembolsos", modal: "refunds" as const },
];

type ModalType = "help" | "contact" | "discord" | "status" | "terms" | "privacy" | "cookies" | "refunds" | null;

const modalContent: Record<NonNullable<ModalType>, { title: string; content: React.ReactNode }> = {
  help: {
    title: "Centro de ayuda",
    content: (
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {[
          { q: "¿Cómo recibo mis skins?", a: "Tras el pago, recibirás un email con las instrucciones de acceso en menos de 5 minutos." },
          { q: "¿Qué hago si no recibo nada?", a: "Contacta con nuestro soporte por Discord o email. Respondemos en menos de 1 hora." },
          { q: "¿Los packs son permanentes?", a: "Sí, todas las skins son permanentes y quedan vinculadas a tu cuenta de Valorant." },
          { q: "¿Puedo pedir reembolso?", a: "Sí, tienes 24h para solicitar reembolso si hay cualquier problema con tu pedido." },
        ].map(({ q, a }) => (
          <div key={q} style={{ background: "rgba(255,255,255,0.03)", borderRadius: "10px", padding: "0.9rem 1rem" }}>
            <div style={{ color: "#fff", fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "0.85rem", marginBottom: "0.35rem" }}>{q}</div>
            <div style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", lineHeight: 1.6 }}>{a}</div>
          </div>
        ))}
      </div>
    ),
  },
  contact: {
    title: "Contacto directo",
    content: (
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <p style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif", lineHeight: 1.7, fontSize: "0.88rem" }}>Puedes contactarnos por cualquiera de estos canales. Respondemos en menos de 1 hora.</p>
        {[
          { icon: <Mail size={16} />, label: "Email", val: "soporte@valopacks.gg" },
          { icon: <MessageCircle size={16} />, label: "Discord", val: "discord.gg/valopacks" },
          { icon: <Clock size={16} />, label: "Horario", val: "24/7 todos los días" },
          { icon: <MapPin size={16} />, label: "Sede", val: "España 🇪🇸" },
        ].map(({ icon, label, val }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: "0.75rem", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px", padding: "0.9rem 1rem" }}>
            <div style={{ color: "#FF4655" }}>{icon}</div>
            <div>
              <div style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
              <div style={{ color: "#fff", fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "0.88rem" }}>{val}</div>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  discord: {
    title: "Únete a nuestro Discord",
    content: (
      <div style={{ textAlign: "center", padding: "1rem 0" }}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>💬</div>
        <p style={{ color: "#D9D9D9", fontFamily: "'Inter', sans-serif", lineHeight: 1.7, fontSize: "0.9rem", marginBottom: "1.5rem" }}>Únete a nuestra comunidad de más de 15.000 jugadores. Soporte en tiempo real, sorteos, y novedades exclusivas.</p>
        <div style={{ background: "rgba(88,101,242,0.1)", border: "1px solid rgba(88,101,242,0.3)", borderRadius: "12px", padding: "1rem", marginBottom: "1.25rem" }}>
          <span style={{ color: "#7289da", fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1rem" }}>discord.gg/valopacks</span>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", flexWrap: "wrap" }}>
          {["15K+ miembros", "Soporte 24/7", "Sorteos semanales"].map(t => (
            <span key={t} style={{ background: "rgba(255,70,85,0.1)", border: "1px solid rgba(255,70,85,0.2)", color: "#FF4655", padding: "3px 10px", borderRadius: "100px", fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 500 }}>{t}</span>
          ))}
        </div>
      </div>
    ),
  },
  status: {
    title: "Estado del servicio",
    content: (
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {[
          { name: "Tienda online", status: "Operativo", ok: true },
          { name: "Entregas automáticas", status: "Operativo", ok: true },
          { name: "Soporte por Discord", status: "Operativo", ok: true },
          { name: "Pasarela de pago", status: "Operativo", ok: true },
          { name: "API de Valorant", status: "Operativo", ok: true },
        ].map(({ name, status, ok }) => (
          <div key={name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px", padding: "0.8rem 1rem" }}>
            <span style={{ color: "#D9D9D9", fontFamily: "'Inter', sans-serif", fontSize: "0.88rem" }}>{name}</span>
            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: ok ? "#22c55e" : "#ef4444", boxShadow: ok ? "0 0 8px #22c55e" : "0 0 8px #ef4444" }} />
              <span style={{ color: ok ? "#22c55e" : "#ef4444", fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", fontWeight: 600 }}>{status}</span>
            </div>
          </div>
        ))}
        <p style={{ color: "#6B7280", fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", textAlign: "center", marginTop: "0.5rem" }}>Última actualización: hace 2 minutos</p>
      </div>
    ),
  },
  terms: {
    title: "Términos de servicio",
    content: (
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", color: "#9CA3AF", fontFamily: "'Inter', sans-serif", fontSize: "0.83rem", lineHeight: 1.7 }}>
        <p><strong style={{ color: "#fff" }}>1. Aceptación de los términos.</strong> Al usar VALOPACKS aceptas estos términos en su totalidad.</p>
        <p><strong style={{ color: "#fff" }}>2. Servicio.</strong> Ofrecemos packs de skins de Valorant adquiridos de forma legítima.</p>
        <p><strong style={{ color: "#fff" }}>3. Pagos.</strong> Todos los pagos son procesados de forma segura. No almacenamos datos de tarjetas.</p>
        <p><strong style={{ color: "#fff" }}>4. Entregas.</strong> Las entregas se realizan en un plazo máximo de 30 minutos tras la confirmación del pago.</p>
        <p><strong style={{ color: "#fff" }}>5. Garantía.</strong> Ofrecemos garantía de 24 horas en todos los pedidos.</p>
        <p><strong style={{ color: "#fff" }}>6. Limitación de responsabilidad.</strong> No somos responsables de cambios en las políticas de Riot Games.</p>
      </div>
    ),
  },
  privacy: {
    title: "Política de privacidad",
    content: (
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", color: "#9CA3AF", fontFamily: "'Inter', sans-serif", fontSize: "0.83rem", lineHeight: 1.7 }}>
        <p><strong style={{ color: "#fff" }}>Datos que recopilamos:</strong> Email para confirmación de pedido, y datos de pago procesados de forma segura por terceros certificados.</p>
        <p><strong style={{ color: "#fff" }}>Uso de los datos:</strong> Solo usamos tus datos para gestionar tu pedido y soporte. Nunca los vendemos a terceros.</p>
        <p><strong style={{ color: "#fff" }}>Retención:</strong> Los datos se conservan 2 años para cumplir obligaciones fiscales.</p>
        <p><strong style={{ color: "#fff" }}>Tus derechos:</strong> Puedes solicitar acceso, rectificación o eliminación de tus datos en cualquier momento contactándonos.</p>
        <p><strong style={{ color: "#fff" }}>Seguridad:</strong> Usamos cifrado SSL y no almacenamos datos de tarjetas de crédito.</p>
      </div>
    ),
  },
  cookies: {
    title: "Política de cookies",
    content: (
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", color: "#9CA3AF", fontFamily: "'Inter', sans-serif", fontSize: "0.83rem", lineHeight: 1.7 }}>
        <p>Usamos cookies para mejorar tu experiencia en VALOPACKS.</p>
        {[
          { type: "Esenciales", desc: "Necesarias para el funcionamiento de la tienda." },
          { type: "Analíticas", desc: "Nos ayudan a entender cómo usas el sitio." },
          { type: "Marketing", desc: "Usadas para mostrarte publicidad relevante." },
        ].map(({ type, desc }) => (
          <div key={type} style={{ background: "rgba(255,255,255,0.03)", borderRadius: "10px", padding: "0.8rem 1rem" }}>
            <strong style={{ color: "#fff" }}>{type}:</strong> {desc}
          </div>
        ))}
      </div>
    ),
  },
  refunds: {
    title: "Política de reembolsos",
    content: (
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", color: "#9CA3AF", fontFamily: "'Inter', sans-serif", fontSize: "0.83rem", lineHeight: 1.7 }}>
        <div style={{ background: "rgba(255,70,85,0.06)", border: "1px solid rgba(255,70,85,0.2)", borderRadius: "12px", padding: "1rem" }}>
          <p style={{ color: "#FF4655", fontWeight: 600, fontFamily: "'Poppins', sans-serif", marginBottom: "0.4rem" }}>Garantía de 24 horas</p>
          <p>Si tu pedido no se entrega correctamente en 24h, te devolvemos el 100% del importe.</p>
        </div>
        <p><strong style={{ color: "#fff" }}>Cómo solicitar reembolso:</strong> Contacta con soporte por Discord o email indicando tu número de pedido.</p>
        <p><strong style={{ color: "#fff" }}>Tiempo de resolución:</strong> Procesamos todos los reembolsos en menos de 48 horas.</p>
        <p><strong style={{ color: "#fff" }}>Excepciones:</strong> No se aceptan reembolsos una vez entregadas las skins correctamente.</p>
      </div>
    ),
  },
};

export function Footer({ onCheckout }: { onCheckout: () => void }) {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <footer style={{ background: "#070B14", borderTop: "1px solid rgba(255,70,85,0.1)", padding: "5rem 2rem 2rem" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>

          {/* CTA Banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              background: "linear-gradient(135deg, rgba(255,70,85,0.12) 0%, rgba(255,70,85,0.05) 100%)",
              border: "1px solid rgba(255,70,85,0.25)",
              borderRadius: "20px",
              padding: "2.5rem",
              marginBottom: "4rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1.5rem",
            }}
          >
            <div>
              <h3 style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "1.4rem", margin: "0 0 0.4rem" }}>¿Listo para conseguir tus skins?</h3>
              <p style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", margin: 0 }}>Entrega en menos de 5 minutos · 100% seguro · Soporte 24/7</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255,70,85,0.5)" }}
              whileTap={{ scale: 0.97 }}
              onClick={onCheckout}
              style={{ background: "#FF4655", color: "#fff", border: "none", borderRadius: "10px", padding: "0.9rem 2rem", fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1rem", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.5rem", whiteSpace: "nowrap" }}
            >
              Comprar ahora <ExternalLink size={16} />
            </motion.button>
          </motion.div>

          {/* Columns */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "3rem", marginBottom: "3rem" }} className="footer-grid">
            {/* Brand */}
            <div>
              <button onClick={() => scrollTo("inicio")} style={{ display: "flex", alignItems: "center", gap: "0.5rem", background: "none", border: "none", cursor: "pointer", marginBottom: "1rem", padding: 0 }}>
                <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "32px", height: "32px" }}>
                  <polygon points="18,2 34,10 34,26 18,34 2,26 2,10" fill="none" stroke="#FF4655" strokeWidth="2" />
                  <polygon points="18,8 28,13 28,23 18,28 8,23 8,13" fill="#FF4655" opacity="0.2" />
                  <line x1="18" y1="2" x2="18" y2="34" stroke="#FF4655" strokeWidth="1.5" opacity="0.5" />
                  <line x1="2" y1="10" x2="34" y2="26" stroke="#FF4655" strokeWidth="1.5" opacity="0.5" />
                  <line x1="34" y1="10" x2="2" y2="26" stroke="#FF4655" strokeWidth="1.5" opacity="0.5" />
                </svg>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "1.3rem" }}>
                  <span style={{ color: "#ffffff" }}>VALO</span>
                  <span style={{ color: "#FF4655" }}>PACKS</span>
                </span>
              </button>
              <p style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif", lineHeight: 1.7, fontSize: "0.85rem", maxWidth: "280px", marginBottom: "1.5rem" }}>
                La tienda más confiable de packs de skins para Valorant. Seguro, rápido y al mejor precio. Más de 10.000 clientes satisfechos desde 2022.
              </p>
              <div style={{ display: "flex", gap: "0.75rem" }}>
                {[Twitter, Instagram, Youtube, MessageCircle].map((Icon, i) => (
                  <motion.button key={i} whileHover={{ scale: 1.15, y: -2 }} style={{ width: "36px", height: "36px", borderRadius: "10px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", color: "#9CA3AF", cursor: "pointer", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#FF4655")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#9CA3AF")}
                  >
                    <Icon size={16} />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Nav */}
            <div>
              <h4 style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "0.85rem", marginBottom: "1.25rem", letterSpacing: "0.05em" }}>Navegación</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                {navLinks.map((link) => (
                  <FooterLink key={link.label} label={link.label} onClick={() => scrollTo(link.target)} />
                ))}
              </div>
            </div>

            {/* Support */}
            <div>
              <h4 style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "0.85rem", marginBottom: "1.25rem", letterSpacing: "0.05em" }}>Soporte</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                {supportLinks.map((link) => (
                  <FooterLink key={link.label} label={link.label} onClick={() => setActiveModal(link.modal)} />
                ))}
              </div>
            </div>

            {/* Legal */}
            <div>
              <h4 style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "0.85rem", marginBottom: "1.25rem", letterSpacing: "0.05em" }}>Legal</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                {legalLinks.map((link) => (
                  <FooterLink key={link.label} label={link.label} onClick={() => setActiveModal(link.modal)} />
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
            <span style={{ color: "#6B7280", fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>© 2026 VALOPACKS. Todos los derechos reservados.</span>
            <span style={{ color: "#6B7280", fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>No afiliado con Riot Games ni Valorant™</span>
          </div>
        </div>
      </footer>

      {/* Info Modal */}
      <AnimatePresence>
        {activeModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveModal(null)}
              style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 300, backdropFilter: "blur(6px)" }} />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: "spring", damping: 26, stiffness: 300 }}
              style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 301, width: "500px", maxWidth: "95vw", maxHeight: "85vh", overflowY: "auto", background: "#0B1020", border: "1px solid rgba(255,70,85,0.2)", borderRadius: "20px", boxShadow: "0 0 60px rgba(255,70,85,0.1), 0 40px 80px rgba(0,0,0,0.6)" }}
            >
              <div style={{ padding: "1.5rem", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, background: "#0B1020", zIndex: 1 }}>
                <span style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1rem" }}>{modalContent[activeModal].title}</span>
                <button onClick={() => setActiveModal(null)} style={{ background: "rgba(255,255,255,0.06)", border: "none", borderRadius: "8px", width: "32px", height: "32px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#9CA3AF" }}>
                  <X size={16} />
                </button>
              </div>
              <div style={{ padding: "1.5rem" }}>
                {modalContent[activeModal].content}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 500px) { .footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  );
}

function FooterLink({ label, onClick }: { label: string; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ color: hovered ? "#FF4655" : "#9CA3AF", background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", textAlign: "left", padding: 0, transition: "color 0.2s", display: "flex", alignItems: "center", gap: "0.3rem" }}
    >
      {label}
      <motion.span animate={{ x: hovered ? 3 : 0, opacity: hovered ? 1 : 0 }} transition={{ duration: 0.15 }}>→</motion.span>
    </button>
  );
}
