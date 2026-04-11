import { motion } from "framer-motion";
import { ApplicationDialog } from "@/components/ApplicationDialog";
import { ExperiencesBackground } from "@/components/ExperiencesBackground";
import { FancyButton } from "@/components/FancyButton";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import beachPicnic from "@assets/1_1775893708518.png";
import familyPhoto from "@assets/IMG_8516_1775899143411.jpeg";
import familyPicnic from "@assets/IMG_8516_1775899271284.jpeg";

const coachingOffers = [
  {
    id: 1,
    label: "Discovery",
    title: "Meet & Greet",
    price: "$30",
    duration: "15 minutes",
    description: "For the woman who is on the fence about starting her lifestyle transformation journey and wants clarity on whether this is her right next move.",
    bullets: [
      "A quick but intentional conversation about where you are right now",
      "Clarity on what may be keeping you stuck or hesitant",
      "Insight into whether The Epix Era path fits your current season",
      "Personalized guidance on what to book next"
    ]
  },
  {
    id: 2,
    label: "Mindset Reset",
    title: "Mindset Shift Call",
    price: "$75",
    duration: "30 minutes",
    description: "For the woman who wants more, but knows her mindset, fear, or overthinking is slowing her down.",
    bullets: [
      "Focused coaching around entering your Epix Era with intention",
      "Guidance on the beliefs, habits, and patterns that need to shift",
      "Support identifying what should be added for a smoother transition",
      "Confidence-building clarity around your next chapter"
    ]
  },
  {
    id: 3,
    label: "Signature Session",
    title: "Epix Era Deep Dive",
    price: "$125",
    duration: "60 minutes",
    description: "For the woman who is serious about transformation and ready for a deeper conversation around reinvention, direction, and her next-level life.",
    bullets: [
      "A personalized deep-dive into your current life and next chapter",
      "Support identifying what needs to be released, rebuilt, and reimagined",
      "Guidance around alignment, confidence, and lifestyle elevation",
      "Strategic next steps tailored to your goals and vision"
    ]
  },
  {
    id: 4,
    label: "Freedom Lifestyle",
    title: "Moving Abroad Coaching",
    price: "$111",
    duration: "60 minutes",
    description: "For the woman dreaming about leaving, relocating, traveling long-term, or creating a more freedom-based lifestyle abroad.",
    bullets: [
      "Destination clarity based on lifestyle, budget, and goals",
      "Guidance around realistic expectations and preparation",
      "Support on first steps, planning priorities, and freedom mindset",
      "A practical starting point so the vision feels real, not overwhelming"
    ]
  }
];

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
    image: beachPicnic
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
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2940&auto=format&fit=crop"
  },
  {
    id: 3,
    emoji: "🌿",
    subtitle: "🌿 We Are One",
    title: "We Are One Family Picnic Experience",
    description: "A beautifully curated setup for meaningful family moments. Relax, connect, and create lasting memories in a fun yet elevated oceanfront experience.",
    price: "$150",
    priceNote: "2 guests",
    extraPriceNote: "Each additional guests $30",
    buttonText: "Book We Are One",
    image: familyPicnic,
    enhancements: [
      { label: "Charcuterie Board", price: "$35–$75" },
      { label: "Champagne Setup", price: "$25–$60" },
      { label: "Photography Session", price: "$75–$150" },
      { label: "Custom Theme Styling", price: "$50+" }
    ],
    inclusions: [
      { heading: "Prime Beach Location", detail: "A carefully selected oceanfront setting with stunning views and golden-hour glow" },
      { heading: "Curated Table Styling", detail: "Elegant place settings, glassware, linens, and design details inspired by luxury editorials" },
      { heading: "Stress-Free Experience", detail: "Full setup and breakdown handled for you — so you can stay present and enjoy" }
    ],
    tagline: "This isn't just a picnic… it's an experience."
  }
];

export default function Experiences() {
  return (
    <div className="min-h-screen bg-[#0E0E0E] pb-20 relative">
      <ExperiencesBackground />

      {/* Hero — smaller version of home hero */}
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

        {/* Coaching Suite — hidden */}
        <div className="hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mb-20"
          >
            <span className="block text-[#C9A24D] uppercase tracking-[0.3em] text-sm mb-4">Coaching Suite</span>
            <h1 className="font-serif text-5xl md:text-7xl mb-6">Curated Experiences</h1>
            <p className="text-xl text-[#F6F1EB]/60 font-light max-w-2xl">
              Each call meets a different season of your journey. Start with clarity, go deeper with reinvention, or step into a freedom-based plan for life abroad.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-32">
            {coachingOffers.map((offer, i) => (
              <motion.article
                key={offer.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
                viewport={{ once: true }}
                className="border border-[#C9A24D]/20 bg-white/[0.025] p-8 flex flex-col"
                data-testid={`card-offer-${offer.id}`}
              >
                <span className="text-[#C9A24D] uppercase tracking-[0.2em] text-xs mb-4 block">{offer.label}</span>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="font-serif text-2xl md:text-3xl text-[#F6F1EB]">{offer.title}</h3>
                  <div className="text-right shrink-0">
                    <span className="block text-[#C9A24D] font-medium text-lg">{offer.price}</span>
                    <span className="block text-[#F6F1EB]/45 text-sm">{offer.duration}</span>
                  </div>
                </div>
                <div className="w-12 h-px bg-[#C9A24D]/30 mb-4" />
                <p className="text-[#F6F1EB]/60 font-light leading-relaxed mb-6 text-sm">{offer.description}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {offer.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <div className="w-4 h-4 rounded-full bg-[#C9A24D]/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 text-[#C9A24D]" />
                      </div>
                      <span className="text-[#F6F1EB]/65 font-light text-sm leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
                <ApplicationDialog
                  defaultInterest={offer.title}
                  trigger={
                    <FancyButton variant="gold" data-testid={`button-book-${offer.id}`} className="w-full">
                      Book {offer.title}
                    </FancyButton>
                  }
                />
              </motion.article>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#F6F1EB]/40 text-sm mb-32 -mt-20 font-light"
          >
            Not sure where to begin? Start with the Meet &amp; Greet and get personalized guidance on your best next step.
          </motion.p>
        </div>

        {/* ── Luxury Beach Experiences ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mb-16"
        >
          <span className="block text-[#C9A24D] uppercase tracking-[0.3em] text-sm mb-4">Lifestyle Experiences</span>
          <h2 className="font-serif text-4xl md:text-6xl mb-6">Luxury Beach Experiences</h2>
          <p className="text-xl text-[#F6F1EB]/60 font-light max-w-2xl">
            We handle every detail so you can simply arrive, relax, and step into your moment.
          </p>
        </motion.div>

        {/* Three Beach Experience Choice Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-32">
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
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E]/60 via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <span className="text-2xl mb-3">{exp.emoji}</span>
                <h3 className="font-serif text-xl text-[#F6F1EB] mb-3">{exp.title}</h3>
                {'subtitle' in exp && exp.subtitle && (
                  <p className="text-[#C9A24D]/70 text-xs tracking-wide mb-3 -mt-1">{exp.subtitle}</p>
                )}
                <div className="w-10 h-px bg-[#C9A24D]/30 mb-3" />
                <p className="text-[#F6F1EB]/60 font-light text-sm leading-relaxed mb-5">
                  {exp.description}
                </p>

                {exp.price && (
                  <div className="mb-5">
                    <span className="text-[#C9A24D] font-serif text-xl font-medium">{exp.price}</span>
                    {exp.priceNote && (
                      <span className="text-[#F6F1EB]/50 text-xs ml-2">({exp.priceNote})</span>
                    )}
                    {exp.extraPriceNote && (
                      <p className="text-[#F6F1EB]/40 text-xs mt-1">{exp.extraPriceNote}</p>
                    )}
                  </div>
                )}

                {'enhancements' in exp && exp.enhancements && (
                  <div className="mb-5">
                    <p className="text-[#F6F1EB]/80 text-xs uppercase tracking-widest mb-3">🥂 Enhance Your Experience</p>
                    <p className="text-[#F6F1EB]/45 text-xs mb-2 font-light">Customize your moment with premium add-ons:</p>
                    <ul className="space-y-1.5">
                      {exp.enhancements.map((item, k) => (
                        <li key={k} className="flex items-center justify-between text-xs">
                          <span className="text-[#F6F1EB]/65">• {item.label}</span>
                          <span className="text-[#C9A24D]/80">{item.price}</span>
                        </li>
                      ))}
                    </ul>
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

                {'tagline' in exp && exp.tagline && (
                  <p className="text-[#C9A24D]/70 text-xs italic mb-5">✨ {exp.tagline}</p>
                )}

                <div className="mt-auto">
                  <ApplicationDialog
                    defaultInterest={exp.title}
                    trigger={
                      <Button
                        variant="outline"
                        className="border-[#C9A24D]/40 text-[#C9A24D] hover:bg-[#C9A24D] hover:text-[#0E0E0E] rounded-none w-full py-5"
                        data-testid={`button-beach-${exp.id}`}
                      >
                        {exp.buttonText}
                      </Button>
                    }
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Solo Travel — separate section ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mb-20"
        >
          <span className="block text-[#C9A24D] uppercase tracking-[0.3em] text-sm mb-4">Travel Planning</span>
          <h2 className="font-serif text-4xl md:text-6xl mb-6">Solo Travel</h2>
          <p className="text-xl text-[#F6F1EB]/60 font-light max-w-2xl">
            A journey back to yourself. Curated itineraries for the woman traveling alone, but never lonely.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32"
        >
          <div>
            <div className="relative aspect-[4/3] overflow-hidden group">
              <div className="absolute inset-0 bg-[#6B0F1A]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
              <img
                src={familyPhoto}
                alt="Solo Travel"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
          </div>
          <div>
            <span className="text-[#C9A24D] uppercase tracking-widest text-sm mb-4 block">Radical Autonomy</span>
            <h2 className="font-serif text-4xl mb-6">Solo Travel</h2>
            <div className="w-16 h-px bg-white/20 mb-8" />
            <p className="text-[#F6F1EB]/70 text-lg leading-relaxed mb-8 font-light">
              Safety, luxury, and serendipity combined. Whether you're planning your first solo trip or your next, we'll help you design an itinerary that feels aligned, intentional, and completely yours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <ApplicationDialog
                defaultInterest="Solo Travel — Itinerary"
                trigger={
                  <Button variant="outline" className="border-[#F6F1EB]/20 text-[#F6F1EB] hover:bg-[#F6F1EB] hover:text-[#0E0E0E] px-8 py-6 rounded-none min-w-[180px]" data-testid="button-solo-itinerary">
                    Book My Itinerary
                  </Button>
                }
              />
              <ApplicationDialog
                defaultInterest="Solo Travel — General Inquiry"
                trigger={
                  <Button variant="outline" className="border-[#C9A24D]/40 text-[#C9A24D] hover:bg-[#C9A24D] hover:text-[#0E0E0E] px-8 py-6 rounded-none min-w-[180px]" data-testid="button-solo-inquire">
                    Inquire Now
                  </Button>
                }
              />
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
