import { useState } from "react";
import "../styles/fonts.css";
import { Navbar } from "./components/Navbar";
import type { CartItem } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { BenefitsBar } from "./components/BenefitsBar";
import { PacksSection } from "./components/PacksSection";
import { ReviewsSection } from "./components/ReviewsSection";
import { HowItWorks } from "./components/HowItWorks";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { CheckoutModal } from "./components/CheckoutModal";

/* MARKER-MAKE-KIT-INVOKED */

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const addToCart = (item: CartItem) => {
    setCartItems((prev) => [...prev, item]);
  };

  const removeFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => setCartItems([]);

  const openCheckout = () => setCheckoutOpen(true);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#070B14",
        fontFamily: "'Inter', sans-serif",
        overflowX: "hidden",
      }}
    >
      <Navbar
        cartItems={cartItems}
        onRemoveItem={removeFromCart}
        onCheckout={openCheckout}
      />

      <section id="inicio">
        <HeroSection onShopNow={() => document.getElementById("packs")?.scrollIntoView({ behavior: "smooth" })} />
      </section>

      <BenefitsBar />

      <section id="packs">
        <PacksSection onAddToCart={addToCart} onCheckout={openCheckout} />
      </section>

      <ReviewsSection />

      <section id="como-funciona">
        <HowItWorks />
      </section>

      <section id="faq">
        <FAQ />
      </section>

      <section id="contacto">
        <Footer onCheckout={openCheckout} />
      </section>

      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={clearCart}
      />

      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #070B14; }
        ::-webkit-scrollbar-thumb { background: rgba(255,70,85,0.4); border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #FF4655; }
        body { background: #070B14; overflow-x: hidden; }
      `}</style>
    </div>
  );
}
