import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { label: "Inicio", target: "inicio" },
  { label: "Packs", target: "packs" },
  { label: "Cómo funciona", target: "como-funciona" },
  { label: "FAQ", target: "faq" },
  { label: "Contacto", target: "contacto" },
];

export type CartItem = { id: string; name: string; price: number; color: string };

interface NavbarProps {
  cartItems: CartItem[];
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export function Navbar({ cartItems, onRemoveItem, onCheckout }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  const total = cartItems.reduce((s, i) => s + i.price, 0);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: "80px",
          display: "flex",
          alignItems: "center",
          backgroundColor: scrolled ? "rgba(7, 11, 20, 0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,70,85,0.1)" : "none",
          transition: "all 0.3s ease",
          padding: "0 2rem",
        }}
      >
        <div style={{ maxWidth: "1400px", margin: "0 auto", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <button onClick={() => scrollTo("inicio")} style={{ display: "flex", alignItems: "center", gap: "0.5rem", background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ width: "36px", height: "36px" }}>
              <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
                <polygon points="18,2 34,10 34,26 18,34 2,26 2,10" fill="none" stroke="#FF4655" strokeWidth="2" />
                <polygon points="18,8 28,13 28,23 18,28 8,23 8,13" fill="#FF4655" opacity="0.2" />
                <line x1="18" y1="2" x2="18" y2="34" stroke="#FF4655" strokeWidth="1.5" opacity="0.5" />
                <line x1="2" y1="10" x2="34" y2="26" stroke="#FF4655" strokeWidth="1.5" opacity="0.5" />
                <line x1="34" y1="10" x2="2" y2="26" stroke="#FF4655" strokeWidth="1.5" opacity="0.5" />
              </svg>
            </div>
            <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "1.4rem", letterSpacing: "0.05em" }}>
              <span style={{ color: "#ffffff" }}>VALO</span>
              <span style={{ color: "#FF4655" }}>PACKS</span>
            </span>
          </button>

          {/* Desktop links */}
          <div className="desktop-nav" style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}>
            {navLinks.map((link) => (
              <NavLink key={link.label} label={link.label} onClick={() => scrollTo(link.target)} />
            ))}
          </div>

          {/* Right actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
            <button
              onClick={() => setCartOpen(true)}
              style={{ position: "relative", background: "none", border: "none", cursor: "pointer", color: "#D9D9D9", padding: "0.5rem", transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FF4655")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#D9D9D9")}
            >
              <ShoppingCart size={22} />
              {cartItems.length > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  style={{ position: "absolute", top: 0, right: 0, background: "#FF4655", color: "#fff", borderRadius: "50%", width: "18px", height: "18px", fontSize: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}
                >
                  {cartItems.length}
                </motion.span>
              )}
            </button>
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: "0 0 20px rgba(255,70,85,0.5)" }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo("packs")}
              style={{
                background: "#FF4655",
                color: "#ffffff",
                border: "none",
                borderRadius: "8px",
                padding: "0.6rem 1.4rem",
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 600,
                fontSize: "0.9rem",
                cursor: "pointer",
                letterSpacing: "0.03em",
              }}
            >
              Comprar ahora
            </motion.button>
            {/* Mobile hamburger */}
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#ffffff", display: "none" }}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              style={{
                position: "absolute",
                top: "80px",
                left: 0,
                right: 0,
                background: "rgba(7,11,20,0.98)",
                backdropFilter: "blur(20px)",
                borderBottom: "1px solid rgba(255,70,85,0.15)",
                overflow: "hidden",
              }}
            >
              <div style={{ padding: "1.5rem 2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => scrollTo(link.target)}
                    style={{ color: "#D9D9D9", background: "none", border: "none", cursor: "pointer", fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: "1rem", textAlign: "left" }}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <style>{`
          @media (max-width: 900px) {
            .desktop-nav { display: none !important; }
            .mobile-menu-btn { display: flex !important; }
          }
        `}</style>
      </motion.nav>

      {/* Cart drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.6)",
                zIndex: 100,
                backdropFilter: "blur(4px)",
              }}
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                width: "380px",
                maxWidth: "90vw",
                background: "#0B1020",
                borderLeft: "1px solid rgba(255,70,85,0.2)",
                zIndex: 101,
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Header */}
              <div style={{ padding: "1.5rem", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <ShoppingCart size={20} color="#FF4655" />
                  <span style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.1rem" }}>
                    Tu carrito
                  </span>
                  {cartItems.length > 0 && (
                    <span style={{ background: "rgba(255,70,85,0.15)", border: "1px solid rgba(255,70,85,0.3)", color: "#FF4655", padding: "1px 8px", borderRadius: "100px", fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "0.7rem" }}>
                      {cartItems.length}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  style={{ background: "rgba(255,255,255,0.06)", border: "none", borderRadius: "8px", width: "32px", height: "32px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#9CA3AF" }}
                >
                  <X size={16} />
                </button>
              </div>

              {/* Items */}
              <div style={{ flex: 1, overflowY: "auto", padding: "1.25rem" }}>
                {cartItems.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
                    <ShoppingCart size={48} color="rgba(255,255,255,0.1)" style={{ margin: "0 auto 1rem" }} />
                    <p style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem" }}>
                      Tu carrito está vacío
                    </p>
                    <button
                      onClick={() => { setCartOpen(false); document.getElementById("packs")?.scrollIntoView({ behavior: "smooth" }); }}
                      style={{ marginTop: "1rem", background: "rgba(255,70,85,0.1)", border: "1px solid rgba(255,70,85,0.3)", color: "#FF4655", padding: "0.6rem 1.25rem", borderRadius: "8px", fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "0.85rem", cursor: "pointer" }}
                    >
                      Ver packs disponibles
                    </button>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    <AnimatePresence>
                      {cartItems.map((item) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          style={{
                            background: "rgba(13,21,38,0.8)",
                            border: "1px solid rgba(255,255,255,0.07)",
                            borderRadius: "12px",
                            padding: "0.9rem 1rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.75rem",
                          }}
                        >
                          <div style={{ width: "40px", height: "40px", borderRadius: "8px", background: `${item.color}22`, border: `1px solid ${item.color}44`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <div style={{ width: "20px", height: "6px", background: item.color, borderRadius: "3px", opacity: 0.8 }} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "0.85rem" }}>{item.name}</div>
                            <div style={{ color: "#FF4655", fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "0.8rem", marginTop: "2px" }}>{item.price}€</div>
                          </div>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF", padding: "4px", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", transition: "color 0.2s" }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = "#FF4655")}
                            onMouseLeave={(e) => (e.currentTarget.style.color = "#9CA3AF")}
                          >
                            <Trash2 size={15} />
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {/* Footer total + checkout */}
              {cartItems.length > 0 && (
                <div style={{ padding: "1.25rem", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                    <span style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem" }}>Total</span>
                    <span style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "1.4rem" }}>{total}€</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(255,70,85,0.5)" }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => { setCartOpen(false); onCheckout(); }}
                    style={{
                      width: "100%",
                      background: "#FF4655",
                      color: "#ffffff",
                      border: "none",
                      borderRadius: "10px",
                      padding: "1rem",
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 700,
                      fontSize: "1rem",
                      cursor: "pointer",
                      letterSpacing: "0.03em",
                    }}
                  >
                    Finalizar compra
                  </motion.button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ label, onClick }: { label: string; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        color: hovered ? "#FF4655" : "#D9D9D9",
        background: "none",
        border: "none",
        cursor: "pointer",
        fontFamily: "'Poppins', sans-serif",
        fontWeight: 500,
        fontSize: "0.9rem",
        letterSpacing: "0.02em",
        position: "relative",
        paddingBottom: "4px",
        transition: "color 0.2s",
      }}
    >
      {label}
      <motion.span
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: "#FF4655",
          transformOrigin: "left",
          display: "block",
        }}
      />
    </button>
  );
}
