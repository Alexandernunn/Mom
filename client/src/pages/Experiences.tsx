import { motion } from "framer-motion";
import { ApplicationDialog } from "@/components/ApplicationDialog";
import { ExperiencesBackground } from "@/components/ExperiencesBackground";
import { FancyButton } from "@/components/FancyButton";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import beachPicnic from "@assets/1_1775893708518.png";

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

const experiences = [
  {
    id: 1,
    title: "Girlz Just Wanna Have Fun",
    subtitle: "✨ Choose Your Experience",
    description: "A vibrant, fully styled beach picnic designed for connection, laughter, and unforgettable memories. Featuring luxe tablescapes, layered textures, florals, and curated details tailored to your color vibe.",
    price: "$220",
    priceNote: "up to 6 guests",
    buttonText: "Let's Have Fun",
    image: beachPicnic
  },
  {
    id: 2,
    title: "Solo Travel",
    subtitle: "Radical Autonomy",
    description: "A journey back to yourself. Curated itineraries for the woman traveling alone, but never lonely. Safety, luxury, and serendipity combined.",
    price: null,
    priceNote: null,
    buttonText: "Inquire Now",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2921&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Lifestyle Reset",
    subtitle: "The Total Overhaul",
    description: "A 3-month immersion to redesign your environment, your habits, and your mindset. The ultimate investment in your future self.",
    price: null,
    priceNote: null,
    buttonText: "Inquire Now",
    image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=2940&auto=format&fit=crop"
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

        {/* Page heading */}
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

        {/* Coaching Offer Cards */}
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

        {/* Subtle note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[#F6F1EB]/40 text-sm mb-32 -mt-20 font-light"
        >
          Not sure where to begin? Start with the Meet &amp; Greet and get personalized guidance on your best next step.
        </motion.p>

        {/* Curated Experiences */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mb-20"
        >
          <span className="block text-[#C9A24D] uppercase tracking-[0.3em] text-sm mb-4">Lifestyle Experiences</span>
          <h2 className="font-serif text-4xl md:text-6xl mb-6">Luxury Beach Experiences</h2>
          <p className="text-xl text-[#F6F1EB]/60 font-light max-w-2xl">
            We handle every detail so you can simply arrive, relax, and step into your moment.
          </p>
        </motion.div>

        <div className="space-y-32">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
            >
              <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="relative aspect-[4/3] overflow-hidden group">
                  <div className="absolute inset-0 bg-[#6B0F1A]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <span className="text-[#C9A24D] uppercase tracking-widest text-sm mb-4 block">{exp.subtitle}</span>
                <h2 className="font-serif text-4xl mb-6">{exp.title}</h2>
                <div className="w-16 h-px bg-white/20 mb-8" />
                <p className="text-[#F6F1EB]/70 text-lg leading-relaxed mb-6 font-light">
                  {exp.description}
                </p>
                {exp.price && (
                  <div className="mb-8">
                    <span className="text-[#C9A24D] font-serif text-2xl font-medium">{exp.price}</span>
                    {exp.priceNote && (
                      <span className="text-[#F6F1EB]/50 text-sm ml-2">({exp.priceNote})</span>
                    )}
                  </div>
                )}
                <ApplicationDialog
                  defaultInterest={exp.title}
                  trigger={
                    <Button variant="outline" className="border-[#F6F1EB]/20 text-[#F6F1EB] hover:bg-[#F6F1EB] hover:text-[#0E0E0E] px-8 py-6 rounded-none min-w-[180px]">
                      {exp.buttonText}
                    </Button>
                  }
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
