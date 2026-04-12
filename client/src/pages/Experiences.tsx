import { motion } from "framer-motion";
import { useState } from "react";
import { ExperiencesBackground } from "@/components/ExperiencesBackground";
import { Button } from "@/components/ui/button";
import { CheckoutModal, CheckoutProduct } from "@/components/CheckoutModal";
import beachPicnic from "@assets/1_1775893708518.png";
import familyPicnic from "@assets/IMG_8516_1775899271284.jpeg";
import loversLane from "@assets/2_1776004679501.png";

const luxuryBeachExperiences = [
  {
    id: 1,
    emoji: "💖",
    title: "Girlz Just Wanna Have Fun",
    description: "A vibrant, fully styled beach picnic designed for connection, laughter, and unforgettable memories. Featuring luxe tablescapes, layered textures, florals, and curated details tailored to your color vibe.",
    price: "$220",
    priceNote: "up to 6 guests",
    extraPriceNote: null,
    buttonText: "Let's Have Fun",
    image: beachPicnic,
    calLink: "https://cal.com/theepixera/girlz-just-want-to-have-fun",
    inclusions: [
      { heading: "Prime Beach Location", detail: "A carefully selected oceanfront setting with stunning views and golden-hour glow" },
      { heading: "Curated Table Styling", detail: "Luxe tablescapes, layered textures, florals, and design details tailored to your color vibe" },
      { heading: "Epix Era Hat", detail: "Each guest receives a signature Epix Era hat — included in every package" },
      { heading: "Stress-Free Experience", detail: "Full setup and breakdown handled for you — so you can stay present and enjoy" }
    ],
    tagline: "Show up and glow — we handle everything else."
  },
  {
    id: 2,
    emoji: "🌹",
    title: "Lover's Lane",
    description: "An intimate, romantic setup designed for connection and ambiance. Soft candlelight, sunset views, and intentional styling create the perfect setting for date nights, anniversaries, or proposals.",
    price: "$150",
    priceNote: "2 guests",
    extraPriceNote: "$30 each additional guest",
    buttonText: "Book Lover's Lane",
    image: loversLane,
    calLink: "https://cal.com/theepixera/lover-s-lane",
    inclusions: [
      { heading: "Prime Beach Location", detail: "A carefully selected oceanfront setting with stunning views and golden-hour glow" },
      { heading: "Romantic Table Styling", detail: "Soft candlelight, intimate place settings, and intentional design details for two" },
      { heading: "Epix Era Hat", detail: "Each guest receives a signature Epix Era hat — included in every package" },
      { heading: "Stress-Free Experience", detail: "Full setup and breakdown handled for you — so you can stay fully present in the moment" }
    ],
    tagline: "Every detail curated. Every moment yours."
  },
  {
    id: 3,
    emoji: "🌿",
    title: "We Are One Family Picnic Experience",
    description: "A beautifully curated setup for meaningful family moments. Relax, connect, and create lasting memories in a fun yet elevated oceanfront experience.",
    price: "$220",
    priceNote: "6 people",
    extraPriceNote: null,
    buttonText: "Book We Are One",
    image: familyPicnic,
    calLink: "https://cal.com/theepixera",
    inclusions: [
      { heading: "Prime Beach Location", detail: "A carefully selected oceanfront setting with stunning views and golden-hour glow" },
      { heading: "Curated Table Styling", detail: "Elegant place settings, glassware, linens, and design details inspired by luxury editorials" },
      { heading: "Epix Era Hat", detail: "Each guest receives a signature Epix Era hat — included in every package" },
      { heading: "Stress-Free Experience", detail: "Full setup and breakdown handled for you — so you can stay present and enjoy" }
    ],
    tagline: "This isn't just a picnic… it's an experience."
  }
];

const addOns = [
  { emoji: "🧀", label: "Charcuterie Board", price: "$75", amount: 75, productId: "addon-charcuterie" },
  { emoji: "🥂", label: "Champagne Setup", price: "$60", amount: 60, productId: "addon-champagne" },
  { emoji: "📸", label: "Photography Session", price: "$150", amount: 150, productId: "addon-photography" },
  { emoji: "✨", label: "Custom Theme Styling", price: "$50", amount: 50, productId: "addon-styling" }
];

export default function Experiences() {
  const [checkout, setCheckout] = useState<{ open: boolean; product: CheckoutProduct }>({
    open: false,
    product: { productId: "", name: "", price: 0, type: "digital" },
  });

  const openCheckout = (product: CheckoutProduct) => setCheckout({ open: true, product });
  const closeCheckout = () => setCheckout((prev) => ({ ...prev, open: false }));

  return (
    <div className="min-h-screen bg-[#0E0E0E] pb-16 md:pb-20 relative">
      <ExperiencesBackground />

      <section className="relative h-[40vh] md:h-[58vh] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <iframe
            src="https://p.superdesign.dev/draft/34f048ec-7743-4724-a5d3-dd44b6b01058"
            className="absolute inset-0 w-full h-full border-0 pointer-events-none"
            style={{ zIndex: 0 }}
            allow="autoplay"
            title="Experiences Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E0E0E]/60 via-transparent to-[#0E0E0E] z-10" />
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6 relative z-10 pt-10 md:pt-20">
        {/* Section heading */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-4xl mb-10 md:mb-16">
          <span className="block text-[#C9A24D] uppercase tracking-[0.3em] text-xs md:text-sm mb-3 md:mb-4">Lifestyle Experiences</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl mb-4 md:mb-6">Luxury Beach Experiences</h2>
          <p className="text-base md:text-xl text-[#F6F1EB]/60 font-light max-w-2xl">
            We handle every detail so you can simply arrive, relax, and step into your moment.
          </p>
        </motion.div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
          {luxuryBeachExperiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12, duration: 0.7 }}
              viewport={{ once: true }}
              className="border border-[#C9A24D]/20 bg-white/[0.025] flex flex-col overflow-hidden"
              data-testid={`card-beach-${exp.id}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={exp.image} alt={exp.title} loading={i === 0 ? "eager" : "lazy"} decoding={i === 0 ? "auto" : "async"} fetchPriority={i === 0 ? "high" : undefined} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E]/60 via-transparent to-transparent" />
              </div>

              <div className="p-5 md:p-6 flex flex-col flex-1">
                <span className="text-xl md:text-2xl mb-2 md:mb-3">{exp.emoji}</span>
                <h3 className="font-serif text-lg md:text-xl text-[#F6F1EB] mb-2 md:mb-3">{exp.title}</h3>
                <div className="w-10 h-px bg-[#C9A24D]/30 mb-3" />
                <p className="text-[#F6F1EB]/60 font-light text-sm leading-relaxed mb-4 md:mb-5">{exp.description}</p>

                {exp.price && (
                  <div className="mb-4 md:mb-5">
                    <span className="text-[#C9A24D] font-serif text-lg md:text-xl font-medium">{exp.price}</span>
                    {exp.priceNote && <span className="text-[#F6F1EB]/50 text-xs ml-2">({exp.priceNote})</span>}
                    {exp.extraPriceNote && <p className="text-[#F6F1EB]/40 text-xs mt-1">{exp.extraPriceNote}</p>}
                  </div>
                )}

                {'inclusions' in exp && exp.inclusions && (
                  <div className="mb-4 md:mb-5">
                    <p className="text-[#F6F1EB]/80 text-xs uppercase tracking-widest mb-2 md:mb-3">🌊 What's Included</p>
                    <ul className="space-y-2 md:space-y-3">
                      {exp.inclusions.map((item, k) => (
                        <li key={k}>
                          <p className="text-[#F6F1EB]/80 text-xs font-medium mb-0.5">• {item.heading}</p>
                          <p className="text-[#F6F1EB]/45 text-xs font-light leading-relaxed pl-3">{item.detail}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {'tagline' in exp && exp.tagline && <p className="text-[#C9A24D]/70 text-xs italic mb-4 md:mb-5">✨ {exp.tagline}</p>}

                <div className="mt-auto">
                  <a href={exp.calLink} target="_blank" rel="noopener noreferrer" className="block">
                    <Button
                      variant="outline"
                      className="border-[#C9A24D]/40 text-[#C9A24D] hover:bg-[#C9A24D] hover:text-[#0E0E0E] rounded-none w-full py-5"
                      data-testid={`button-beach-${exp.id}`}
                    >
                      {exp.buttonText}
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Enhance Any Experience — add-ons card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="border border-[#C9A24D]/20 bg-white/[0.025] p-5 md:p-8 mb-16 md:mb-24"
          data-testid="card-addons"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xl md:text-2xl">🥂</span>
            <h3 className="font-serif text-xl md:text-2xl text-[#F6F1EB]">Enhance Any Experience</h3>
          </div>
          <div className="w-12 h-px bg-[#C9A24D]/30 mb-3 md:mb-4" />
          <p className="text-[#F6F1EB]/55 font-light text-sm leading-relaxed mb-5 md:mb-6">
            Customize your moment with premium add-ons available for any beach experience.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {addOns.map((item, k) => (
              <div key={k} className="border border-[#C9A24D]/15 bg-white/[0.02] p-4 flex flex-col gap-2" data-testid={`addon-item-${k}`}>
                <span className="text-xl">{item.emoji}</span>
                <span className="text-[#F6F1EB]/80 text-sm font-medium leading-snug">{item.label}</span>
                <span className="text-[#C9A24D] text-sm font-serif">{item.price}</span>
                <Button
                  variant="outline"
                  className="border-[#C9A24D]/40 text-[#C9A24D] hover:bg-[#C9A24D] hover:text-[#0E0E0E] rounded-none w-full py-2 text-xs mt-1"
                  data-testid={`button-addon-${k}`}
                  onClick={() => openCheckout({ productId: item.productId, name: item.label, price: item.amount, type: "digital" })}
                >
                  Add À La Carte
                </Button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <CheckoutModal
        open={checkout.open}
        onClose={closeCheckout}
        product={checkout.product}
      />
    </div>
  );
}
