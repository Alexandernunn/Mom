import { motion } from "framer-motion";
import { ExperiencesBackground } from "@/components/ExperiencesBackground";
import { Button } from "@/components/ui/button";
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
    calLink: "https://cal.com/theepixera/girlz-just-want-to-have-fun"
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
    calLink: "https://cal.com/theepixera/lover-s-lane"
  },
  {
    id: 3,
    emoji: "🌿",
    title: "We Are One Family Picnic Experience",
    description: "A beautifully curated setup for meaningful family moments. Relax, connect, and create lasting memories in a fun yet elevated oceanfront experience.",
    price: "$150",
    priceNote: "2 guests",
    extraPriceNote: "Each additional guests $30",
    buttonText: "Book We Are One",
    image: familyPicnic,
    calLink: "https://cal.com/theepixera",
    inclusions: [
      { heading: "Prime Beach Location", detail: "A carefully selected oceanfront setting with stunning views and golden-hour glow" },
      { heading: "Curated Table Styling", detail: "Elegant place settings, glassware, linens, and design details inspired by luxury editorials" },
      { heading: "Stress-Free Experience", detail: "Full setup and breakdown handled for you — so you can stay present and enjoy" }
    ],
    tagline: "This isn't just a picnic… it's an experience."
  }
];

const addOns = [
  { label: "Charcuterie Board", price: "$35–$75" },
  { label: "Champagne Setup", price: "$25–$60" },
  { label: "Photography Session", price: "$75–$150" },
  { label: "Custom Theme Styling", price: "$50+" }
];

export default function Experiences() {
  return (
    <div className="min-h-screen bg-[#0E0E0E] pb-20 relative">
      <ExperiencesBackground />

      <section className="relative h-[58vh] overflow-hidden">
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

      <div className="container mx-auto px-6 relative z-10 pt-20">
        {/* Luxury Beach Experiences */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-4xl mb-16">
          <span className="block text-[#C9A24D] uppercase tracking-[0.3em] text-sm mb-4">Lifestyle Experiences</span>
          <h2 className="font-serif text-4xl md:text-6xl mb-6">Luxury Beach Experiences</h2>
          <p className="text-xl text-[#F6F1EB]/60 font-light max-w-2xl">
            We handle every detail so you can simply arrive, relax, and step into your moment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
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
                <img src={exp.image} alt={exp.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E]/60 via-transparent to-transparent" />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <span className="text-2xl mb-3">{exp.emoji}</span>
                <h3 className="font-serif text-xl text-[#F6F1EB] mb-3">{exp.title}</h3>
                <div className="w-10 h-px bg-[#C9A24D]/30 mb-3" />
                <p className="text-[#F6F1EB]/60 font-light text-sm leading-relaxed mb-5">{exp.description}</p>

                {exp.price && (
                  <div className="mb-5">
                    <span className="text-[#C9A24D] font-serif text-xl font-medium">{exp.price}</span>
                    {exp.priceNote && <span className="text-[#F6F1EB]/50 text-xs ml-2">({exp.priceNote})</span>}
                    {exp.extraPriceNote && <p className="text-[#F6F1EB]/40 text-xs mt-1">{exp.extraPriceNote}</p>}
                  </div>
                )}

                {'inclusions' in exp && exp.inclusions && (
                  <div className="mb-5">
                    <p className="text-[#F6F1EB]/80 text-xs uppercase tracking-widest mb-3">🌊 What's Included</p>
                    <ul className="space-y-3">
                      {exp.inclusions.map((item, k) => (
                        <li key={k}>
                          <p className="text-[#F6F1EB]/80 text-xs font-medium mb-0.5">• {item.heading}</p>
                          <p className="text-[#F6F1EB]/45 text-xs font-light leading-relaxed pl-3">{item.detail}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {'tagline' in exp && exp.tagline && <p className="text-[#C9A24D]/70 text-xs italic mb-5">✨ {exp.tagline}</p>}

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

        {/* Enhance Any Experience — standalone add-ons card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="border border-[#C9A24D]/20 bg-white/[0.025] p-8 mb-32"
          data-testid="card-addons"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">🥂</span>
            <h3 className="font-serif text-2xl text-[#F6F1EB]">Enhance Any Experience</h3>
          </div>
          <div className="w-12 h-px bg-[#C9A24D]/30 mb-4" />
          <p className="text-[#F6F1EB]/55 font-light text-sm leading-relaxed mb-6">
            Customize your moment with premium add-ons available for any beach experience.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {addOns.map((item, k) => (
              <div key={k} className="border border-[#C9A24D]/15 bg-white/[0.02] p-4 flex flex-col gap-1" data-testid={`addon-item-${k}`}>
                <span className="text-[#F6F1EB]/80 text-sm font-medium">{item.label}</span>
                <span className="text-[#C9A24D] text-sm font-serif">{item.price}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
