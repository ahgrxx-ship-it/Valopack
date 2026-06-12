import { motion } from "motion/react";
import { Star } from "lucide-react";

const reviews = [
  { name: "Alejandro M.", avatar: "AM", rating: 5, pack: "Pack Prime", text: "Entrega en menos de 3 minutos, todo perfecto. Las skins están increíbles, repito seguro.", date: "hace 2 días" },
  { name: "Carlos R.", avatar: "CR", rating: 5, pack: "Pack Reaver", text: "Llevaba semanas buscando el pack Reaver a buen precio. Aquí lo encontré y el proceso fue rapidísimo.", date: "hace 4 días" },
  { name: "María G.", avatar: "MG", rating: 5, pack: "Pack Ion", text: "Increíble servicio. Me atendieron por Discord en 5 minutos cuando tuve una duda. 100% recomendado.", date: "hace 1 semana" },
  { name: "Sergio P.", avatar: "SP", rating: 5, pack: "Pack Glitchpop", text: "Ya van 3 compras y todas perfectas. El mejor sitio para comprar skins de Valorant sin duda.", date: "hace 1 semana" },
  { name: "Laura T.", avatar: "LT", rating: 4, pack: "Pack Prime", text: "Muy buena experiencia. Las skins llegaron tal y como prometían. El precio es imbatible.", date: "hace 2 semanas" },
  { name: "David F.", avatar: "DF", rating: 5, pack: "Pack Ion", text: "Dudé al principio pero funcionó a la perfección. Soporte muy profesional y entrega instantánea.", date: "hace 2 semanas" },
  { name: "Irene V.", avatar: "IV", rating: 5, pack: "Pack Reaver", text: "La mejor inversión que he hecho en Valorant. Todo legítimo y sin problemas con la cuenta.", date: "hace 3 semanas" },
  { name: "Pablo S.", avatar: "PS", rating: 5, pack: "Pack Glitchpop", text: "Proceso súper sencillo, en menos de 10 minutos tenía mis skins. Excelente atención al cliente.", date: "hace 3 semanas" },
  { name: "Nuria H.", avatar: "NH", rating: 5, pack: "Pack Prime", text: "Llevo recomendándoselo a todos mis amigos. Calidad premium al mejor precio del mercado.", date: "hace 1 mes" },
  { name: "Rubén C.", avatar: "RC", rating: 5, pack: "Pack Ion", text: "Compré por primera vez sin saber qué esperar y quedé alucinado. Servicio 10/10.", date: "hace 1 mes" },
];

const avatarColors = ["#FF4655", "#D4AF37", "#5bc0f8", "#9b59b6", "#00f5d4", "#ff6b7a", "#4ecdc4", "#f7dc6f", "#a29bfe", "#fd79a8"];

function ReviewCard({ review, colorIdx }: { review: typeof reviews[0]; colorIdx: number }) {
  return (
    <div
      style={{
        flexShrink: 0,
        width: "300px",
        background: "rgba(13,21,38,0.85)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "16px",
        padding: "1.4rem",
        marginRight: "1.25rem",
      }}
    >
      {/* Stars */}
      <div style={{ display: "flex", gap: "2px", marginBottom: "0.75rem" }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={13} fill={i < review.rating ? "#FF4655" : "transparent"} color={i < review.rating ? "#FF4655" : "#374151"} />
        ))}
      </div>
      {/* Text */}
      <p style={{ color: "#D9D9D9", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", lineHeight: 1.65, marginBottom: "1rem" }}>
        "{review.text}"
      </p>
      {/* Author */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
        <div style={{
          width: "34px", height: "34px", borderRadius: "50%",
          background: `linear-gradient(135deg, ${avatarColors[colorIdx % avatarColors.length]}, ${avatarColors[(colorIdx + 3) % avatarColors.length]}44)`,
          border: `1px solid ${avatarColors[colorIdx % avatarColors.length]}44`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "0.65rem", color: "#fff",
          flexShrink: 0,
        }}>
          {review.avatar}
        </div>
        <div>
          <div style={{ color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "0.8rem" }}>{review.name}</div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <span style={{ color: avatarColors[colorIdx % avatarColors.length], fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", fontWeight: 500 }}>{review.pack}</span>
            <span style={{ color: "#374151", fontSize: "0.6rem" }}>·</span>
            <span style={{ color: "#6B7280", fontFamily: "'Inter', sans-serif", fontSize: "0.65rem" }}>{review.date}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({ items, direction = 1, speed = 40 }: { items: typeof reviews; direction?: 1 | -1; speed?: number }) {
  const doubled = [...items, ...items];
  return (
    <div style={{ overflow: "hidden", width: "100%", position: "relative" }}>
      <motion.div
        animate={{ x: direction === 1 ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
        style={{ display: "flex", width: "max-content" }}
      >
        {doubled.map((r, i) => (
          <ReviewCard key={i} review={r} colorIdx={i % avatarColors.length} />
        ))}
      </motion.div>
    </div>
  );
}

export function ReviewsSection() {
  const row1 = reviews.slice(0, 5);
  const row2 = reviews.slice(5, 10);

  return (
    <section style={{ padding: "6rem 0", background: "#070B14", position: "relative", overflow: "hidden" }}>
      {/* Ambient */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "700px", height: "300px", background: "radial-gradient(ellipse, rgba(255,70,85,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* Fade edges */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "120px", background: "linear-gradient(90deg, #070B14, transparent)", zIndex: 10, pointerEvents: "none" }} />
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "120px", background: "linear-gradient(-90deg, #070B14, transparent)", zIndex: 10, pointerEvents: "none" }} />

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 2rem", marginBottom: "3.5rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center" }}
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
            Lo que dicen nuestros clientes
          </span>
          <h2 style={{
            color: "#ffffff",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            margin: "0 0 0.5rem 0",
            letterSpacing: "-0.02em",
          }}>
            +10.000 CLIENTES SATISFECHOS
          </h2>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "0.75rem" }}>
            <motion.div initial={{ width: 0 }} whileInView={{ width: "80px" }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} style={{ height: "3px", background: "#FF4655", borderRadius: "100px" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
            {[1,2,3,4,5].map(i => <Star key={i} size={18} fill="#FF4655" color="#FF4655" />)}
            <span style={{ color: "#D9D9D9", fontFamily: "'Poppins', sans-serif", fontWeight: 700, marginLeft: "0.4rem" }}>4.97</span>
            <span style={{ color: "#9CA3AF", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>· Valoración media</span>
          </div>
        </motion.div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        <MarqueeRow items={row1} direction={1} speed={45} />
        <MarqueeRow items={row2} direction={-1} speed={38} />
      </div>
    </section>
  );
}
