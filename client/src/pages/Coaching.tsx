import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { FancyButton } from "@/components/FancyButton";
import { ExperiencesBackground } from "@/components/ExperiencesBackground";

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
    ],
    calLink: "https://cal.com/theepixera/15min"
  },
  {
    id: 2,
    label: "Mindset Transform",
    title: "Mindset Shift Call",
    price: "$125",
    duration: "30 minutes",
    description: "For the woman who wants more, but knows her mindset, fear, or overthinking is slowing her down.",
    bullets: [
      "Focused coaching around entering your Epix Era with intention",
      "Guidance on the beliefs, habits, and patterns that need to shift",
      "Support identifying what should be added for a smoother transition",
      "Confidence-building clarity around your next chapter"
    ],
    calLink: "https://cal.com/theepixera/mindset-shift"
  },
  {
    id: 3,
    label: "Signature Session",
    title: "Epix Era Deep Dive",
    price: "$197",
    duration: "60 minutes",
    description: "For the woman who is serious about transformation and ready for a deeper conversation around reinvention, direction, and her next-level life.",
    bullets: [
      "A personalized deep-dive into your current life and next chapter",
      "Support identifying what needs to be released, rebuilt, and reimagined",
      "Guidance around alignment, confidence, and lifestyle elevation",
      "Strategic next steps tailored to your goals and vision"
    ],
    calLink: "https://cal.com/theepixera/60min"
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
    ],
    calLink: "https://cal.com/theepixera/moving-abroad"
  }
];

export default function Coaching() {
  return (
    <div className="min-h-screen bg-[#0E0E0E] pb-16 md:pb-24 relative">
      <ExperiencesBackground />

      {/* Hero */}
      <section className="relative h-[40vh] md:h-[58vh] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <iframe
            src="https://p.superdesign.dev/draft/34f048ec-7743-4724-a5d3-dd44b6b01058"
            className="absolute inset-0 w-full h-full border-0 pointer-events-none"
            style={{ zIndex: 0 }}
            allow="autoplay"
            title="Coaching Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E0E0E]/60 via-transparent to-[#0E0E0E] z-10" />
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6 relative z-10 pt-10 md:pt-20">
        {/* Page heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mb-10 md:mb-16"
        >
          <span className="block text-[#C9A24D] uppercase tracking-[0.3em] text-xs md:text-sm mb-3 md:mb-4">Coaching Suite</span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-7xl mb-4 md:mb-6">Curated Sessions</h1>
          <p className="text-base md:text-xl text-[#F6F1EB]/60 font-light max-w-2xl">
            Each call meets a different season of your journey. Start with clarity, go deeper with reinvention, or step into a freedom-based plan for life abroad.
          </p>
        </motion.div>

        {/* Coaching Offer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-10 md:mb-16">
          {coachingOffers.map((offer, i) => (
            <motion.article
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              viewport={{ once: true }}
              className="border border-[#C9A24D]/20 bg-white/[0.025] p-5 md:p-8 flex flex-col"
              data-testid={`card-coaching-${offer.id}`}
            >
              <span className="text-[#C9A24D] uppercase tracking-[0.2em] text-xs mb-3 md:mb-4 block">{offer.label}</span>
              <div className="flex items-start justify-between gap-4 mb-3 md:mb-4">
                <h3 className="font-serif text-xl md:text-3xl text-[#F6F1EB]">{offer.title}</h3>
                <div className="text-right shrink-0">
                  <span className="block text-[#C9A24D] font-medium text-base md:text-lg">{offer.price}</span>
                  <span className="block text-[#F6F1EB]/45 text-xs md:text-sm">{offer.duration}</span>
                </div>
              </div>
              <div className="w-12 h-px bg-[#C9A24D]/30 mb-3 md:mb-4" />
              <p className="text-[#F6F1EB]/60 font-light leading-relaxed mb-5 md:mb-6 text-sm">{offer.description}</p>
              <ul className="space-y-2 md:space-y-3 mb-6 md:mb-8 flex-1">
                {offer.bullets.map((b, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <div className="w-4 h-4 rounded-full bg-[#C9A24D]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-[#C9A24D]" />
                    </div>
                    <span className="text-[#F6F1EB]/65 font-light text-sm leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
              <a href={offer.calLink} target="_blank" rel="noopener noreferrer" className="block">
                <FancyButton variant="gold" data-testid={`button-book-coaching-${offer.id}`} className="w-full">
                  Book {offer.title}
                </FancyButton>
              </a>
            </motion.article>
          ))}
        </div>

        {/* Subtle note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[#F6F1EB]/40 text-sm font-light text-center pb-4"
        >
          Not sure where to begin? Start with the Meet &amp; Greet and get personalized guidance on your best next step.
        </motion.p>
      </div>
    </div>
  );
}
