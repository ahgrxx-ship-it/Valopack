import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CreditCard, Shield, Lock, ChevronRight, Check, Loader } from "lucide-react";
import type { CartItem } from "./Navbar";

type Step = "summary" | "payment" | "success";

const paymentMethods = [
  { id: "card", label: "Tarjeta de crédito / débito", icon: "💳" },
  { id: "paypal", label: "PayPal", icon: "🅿️" },
  { id: "bizum", label: "Bizum", icon: "📱" },
];

interface Props {
  open: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onClearCart: () => void;
}

export function CheckoutModal({ open, onClose, cartItems, onClearCart }: Props) {
  const [step, setStep] = useState<Step>("summary");
  const [payMethod, setPayMethod] = useState("card");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", cardNum: "", expiry: "", cvv: "", name: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const total = cartItems.reduce((s, i) => s + i.price, 0);

  const handleClose = () => {
    onClose();
    setTimeout(() => { setStep("summary"); setErrors({}); setLoading(false); }, 400);
  };

  const validatePayment = () => {
    const e: Record<string, string> = {};
    if (!form.email.includes("@")) e.email = "Email inválido";
    if (payMethod === "card") {
      if (form.cardNum.replace(/\s/g, "").length < 16) e.cardNum = "Número de tarjeta inválido";
      if (!form.expiry.match(/^\d{2}\/\d{2}$/)) e.expiry = "Formato MM/AA";
      if (form.cvv.length < 3) e.cvv = "CVV inválido";
      if (!form.name.trim()) e.name = "Nombre requerido";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = () => {
    if (!validatePayment()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("success");
      onClearCart();
    }, 2200);
  };

  const formatCard = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
    return digits;
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={handleClose}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 200, backdropFilter: "blur(6px)" }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 20 }}
            transition={{ type: "spring", damping: 26, stiffness: 300 }}
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 201,
              width: "520px",
              maxWidth: "95vw",
              maxHeight: "90vh",
              overflowY: "auto",
              background: "#0B1020",
              border: "1px solid rgba(255,70,85,0.2)",
              borderRadius: "24px",
              boxShadow: "0 0 80px rgba(255,70,85,0.15), 0 40px 100px rgba(0,0,0,0.6)",
            }}
          >
            {/* Header */}
            <div style={{ padding: "1.5rem 1.75rem", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, background: "#0B1020", zIndex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                {step !== "success" && (
                  <div style={{ display: "flex", gap: "0.4rem" }}>
                    {(["summary", "payment"] as Step[]).map((s, i) => (
                      <div key={s} style={{ width: i === (step === "summary" ? 0 : 1) ? "20px" : "8px", height: "8px", borderRadius: "100px", background: i <= (step === "payment" ? 1 : 0) ? "#FF4655" : "rgba(255,255,255,0.15)", transition: "all 0.3s" }} />
                    ))}
                  </div>
                )}
                <span style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1rem" }}>
                  {step === "summary" && "Resumen del pedido"}
                  {step === "payment" && "Datos de pago"}
                  {step === "success" && "¡Compra completada!"}
                </span>
              </div>
              <button onClick={handleClose} style={{ background: "rgba(255,255,255,0.06)", border: "none", borderRadius: "8px", width: "32px", height: "32px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#9CA3AF" }}>
                <X size={16} />
              </button>
            </div>

            {/* Step: Summary */}
            {step === "summary" && (
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{ padding: "1.5rem 1.75rem" }}>
                {cartItems.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "2rem", color: "#9CA3AF", fontFamily: "'Inter', sans-serif" }}>
                    No tienes packs seleccionados.
                  </div>
                ) : (
                  <>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.5rem" }}>
                      {cartItems.map((item) => (
                        <div key={item.id} style={{ display: "flex", alignItems: "center", gap: "1rem", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "0.9rem 1rem" }}>
                          <div style={{ width: "42px", height: "42px", borderRadius: "10px", background: `${item.color}22`, border: `1px solid ${item.color}44`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <div style={{ width: "22px", height: "7px", background: item.color, borderRadius: "3px", opacity: 0.85 }} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "0.9rem" }}>{item.name}</div>
                            <div style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", marginTop: "2px" }}>Entrega inmediata · Sin riesgo de ban</div>
                          </div>
                          <span style={{ color: "#FF4655", fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "1rem" }}>{item.price}€</span>
                        </div>
                      ))}
                    </div>

                    {/* Trust signals */}
                    <div style={{ background: "rgba(255,70,85,0.05)", border: "1px solid rgba(255,70,85,0.12)", borderRadius: "12px", padding: "1rem", marginBottom: "1.5rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      {["100% seguro y sin riesgo de ban", "Entrega en menos de 5 minutos", "Soporte 24/7 por Discord"].map((t) => (
                        <div key={t} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                          <Check size={13} color="#FF4655" />
                          <span style={{ color: "#D9D9D9", fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>{t}</span>
                        </div>
                      ))}
                    </div>

                    {/* Total */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem 0", borderTop: "1px solid rgba(255,255,255,0.06)", marginBottom: "1.25rem" }}>
                      <span style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif" }}>Total a pagar</span>
                      <span style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "1.6rem" }}>{total}€</span>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(255,70,85,0.4)" }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setStep("payment")}
                      style={{ width: "100%", background: "#FF4655", color: "#fff", border: "none", borderRadius: "12px", padding: "1rem", fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}
                    >
                      Continuar al pago <ChevronRight size={18} />
                    </motion.button>
                  </>
                )}
              </motion.div>
            )}

            {/* Step: Payment */}
            {step === "payment" && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ padding: "1.5rem 1.75rem" }}>
                {/* Payment method selector */}
                <div style={{ marginBottom: "1.5rem" }}>
                  <label style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "0.75rem" }}>Método de pago</label>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {paymentMethods.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setPayMethod(m.id)}
                        style={{
                          background: payMethod === m.id ? "rgba(255,70,85,0.1)" : "rgba(255,255,255,0.03)",
                          border: `1px solid ${payMethod === m.id ? "rgba(255,70,85,0.4)" : "rgba(255,255,255,0.07)"}`,
                          borderRadius: "10px",
                          padding: "0.8rem 1rem",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.75rem",
                          transition: "all 0.2s",
                        }}
                      >
                        <span style={{ fontSize: "1.1rem" }}>{m.icon}</span>
                        <span style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: "0.9rem" }}>{m.label}</span>
                        {payMethod === m.id && <Check size={14} color="#FF4655" style={{ marginLeft: "auto" }} />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Email always */}
                <Field label="Email" error={errors.email}>
                  <input
                    type="email"
                    placeholder="tu@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    style={inputStyle(!!errors.email)}
                  />
                </Field>

                {/* Card fields */}
                {payMethod === "card" && (
                  <>
                    <Field label="Nombre en la tarjeta" error={errors.name}>
                      <input placeholder="Juan García" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle(!!errors.name)} />
                    </Field>
                    <Field label="Número de tarjeta" error={errors.cardNum}>
                      <div style={{ position: "relative" }}>
                        <input
                          placeholder="0000 0000 0000 0000"
                          value={form.cardNum}
                          onChange={(e) => setForm({ ...form, cardNum: formatCard(e.target.value) })}
                          style={{ ...inputStyle(!!errors.cardNum), paddingRight: "3rem" }}
                        />
                        <CreditCard size={16} color="#6B7280" style={{ position: "absolute", right: "0.9rem", top: "50%", transform: "translateY(-50%)" }} />
                      </div>
                    </Field>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                      <Field label="Caducidad" error={errors.expiry}>
                        <input placeholder="MM/AA" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: formatExpiry(e.target.value) })} style={inputStyle(!!errors.expiry)} />
                      </Field>
                      <Field label="CVV" error={errors.cvv}>
                        <input placeholder="123" maxLength={4} value={form.cvv} onChange={(e) => setForm({ ...form, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })} style={inputStyle(!!errors.cvv)} />
                      </Field>
                    </div>
                  </>
                )}

                {/* Security note */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.5rem", marginBottom: "1.5rem" }}>
                  <Lock size={12} color="#6B7280" />
                  <span style={{ color: "#6B7280", fontFamily: "'Inter', sans-serif", fontSize: "0.72rem" }}>Pago seguro con cifrado SSL de 256 bits</span>
                </div>

                {/* Total */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem 0", borderTop: "1px solid rgba(255,255,255,0.06)", marginBottom: "1.25rem" }}>
                  <span style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif" }}>Total</span>
                  <span style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "1.5rem" }}>{total}€</span>
                </div>

                <div style={{ display: "flex", gap: "0.75rem" }}>
                  <button
                    onClick={() => setStep("summary")}
                    style={{ padding: "1rem 1.25rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", color: "#D9D9D9", fontFamily: "'Poppins', sans-serif", fontWeight: 600, cursor: "pointer", fontSize: "0.9rem" }}
                  >
                    Atrás
                  </button>
                  <motion.button
                    whileHover={{ scale: loading ? 1 : 1.02, boxShadow: "0 0 30px rgba(255,70,85,0.4)" }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handlePay}
                    disabled={loading}
                    style={{ flex: 1, background: "#FF4655", color: "#fff", border: "none", borderRadius: "12px", padding: "1rem", fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1rem", cursor: loading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", opacity: loading ? 0.85 : 1 }}
                  >
                    {loading ? (
                      <><Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> Procesando...</>
                    ) : (
                      <><Shield size={16} /> Pagar {total}€</>
                    )}
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Step: Success */}
            {step === "success" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ padding: "3rem 1.75rem", textAlign: "center" }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.1 }}
                  style={{ width: "80px", height: "80px", borderRadius: "50%", background: "linear-gradient(135deg, #FF4655, #cc1a28)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", boxShadow: "0 0 50px rgba(255,70,85,0.4)" }}
                >
                  <Check size={38} color="#fff" strokeWidth={2.5} />
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "1.5rem", margin: "0 0 0.5rem" }}
                >
                  ¡Compra realizada!
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif", lineHeight: 1.7, margin: "0 0 0.5rem" }}
                >
                  Te hemos enviado los detalles a tu email.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  style={{ color: "#FF4655", fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "0.9rem", marginBottom: "2rem" }}
                >
                  Recibirás tus skins en menos de 5 minutos ⚡
                </motion.p>
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  whileHover={{ scale: 1.04 }}
                  onClick={handleClose}
                  style={{ background: "#FF4655", color: "#fff", border: "none", borderRadius: "12px", padding: "0.9rem 2.5rem", fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1rem", cursor: "pointer" }}
                >
                  Cerrar
                </motion.button>
              </motion.div>
            )}
          </motion.div>

          <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
        </>
      )}
    </AnimatePresence>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "0.9rem" }}>
      <label style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>{label}</label>
      {children}
      {error && <p style={{ color: "#FF4655", fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", marginTop: "0.3rem" }}>{error}</p>}
    </div>
  );
}

function inputStyle(hasError: boolean): React.CSSProperties {
  return {
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    border: `1px solid ${hasError ? "#FF4655" : "rgba(255,255,255,0.1)"}`,
    borderRadius: "10px",
    padding: "0.75rem 1rem",
    color: "#ffffff",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.9rem",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  };
}
