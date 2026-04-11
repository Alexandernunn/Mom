import { motion } from "framer-motion";
import { ApplicationDialog } from "@/components/ApplicationDialog";
import { FancyButton } from "@/components/FancyButton";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import video1 from "@assets/copy_9842C125-5E3F-49D7-98FA-5F4DE81C03D1_1775890398547.MOV";
import video2 from "@assets/FullSizeRender_1775890488092.MOV";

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
    title: "Proposal & Romance",
    subtitle: "Orchestrated Intimacy",
    description: "For moments that define a lifetime. We handle the logistics; you simply show up and fall in love all over again.",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2940&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Solo Travel",
    subtitle: "Radical Autonomy",
    description: "A journey back to yourself. Curated itineraries for the woman traveling alone, but never lonely. Safety, luxury, and serendipity combined.",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2921&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Lifestyle Reset",
    subtitle: "The Total Overhaul",
    description: "A 3-month immersion to redesign your environment, your habits, and your mindset. The ultimate investment in your future self.",
    image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=2940&auto=format&fit=crop"
  }
];

export default function Experiences() {
  return (
    <div className="min-h-screen bg-[#0E0E0E]">

      {/* Hero — same iframe as Home */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <iframe
            src="https://p.superdesign.dev/draft/34f048ec-7743-4724-a5d3-dd44b6b01058"
            className="absolute inset-0 w-full h-full border-0 pointer-events-none"
            style={{ zIndex: 0 }}
            allow="autoplay"
            title="Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E0E0E]/60 via-transparent to-[#0E0E0E] z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#6B0F1A]/20 via-transparent to-transparent z-10" />
        </div>
        <div className="relative z-20 text-center px-6">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="block text-[#C9A24D] uppercase tracking-[0.3em] text-sm mb-5"
          >
            Coaching Suite
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-[#F6F1EB] leading-tight"
          >
            Curated Experiences
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-[#F6F1EB]/60 font-light text-lg mt-6 max-w-xl mx-auto"
          >
            Each call meets a different season of your journey.
          </motion.p>
        </div>
      </section>

      {/* Video 1 — full bleed top slice of the sandwich */}
      <div className="w-full h-screen overflow-hidden">
        <video
          src={video1}
          autoPlay
          loop
          muted
          playsInline
          data-testid="video-experiences-1"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Coaching Offer Cards — the sandwich filling */}
      <div className="bg-[#0E0E0E] py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mb-16"
          >
            <span className="block text-[#C9A24D] uppercase tracking-[0.3em] text-sm mb-4">The Coaching Suite</span>
            <h2 className="font-serif text-4xl md:text-5xl mb-4">Your coaching suite, designed for clarity, reinvention, and bold next moves.</h2>
            <p className="text-[#F6F1EB]/55 font-light max-w-2xl leading-relaxed">
              Start small with clarity, go deeper with reinvention, or step into a freedom-based plan for life abroad.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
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
            className="text-[#F6F1EB]/40 text-sm font-light"
          >
            Not sure where to begin? Start with the Meet &amp; Greet and get personalized guidance on your best next step.
          </motion.p>
        </div>
      </div>

      {/* Video 2 — full bleed bottom slice of the sandwich */}
      <div className="w-full h-screen overflow-hidden">
        <video
          src={video2}
          autoPlay
          loop
          muted
          playsInline
          data-testid="video-experiences-2"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Curated Experiences */}
      <div className="bg-[#0E0E0E] py-24 pb-32">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mb-20"
          >
            <span className="block text-[#C9A24D] uppercase tracking-[0.3em] text-sm mb-4">Lifestyle Experiences</span>
            <h2 className="font-serif text-4xl md:text-6xl mb-6">We don't sell packages.</h2>
            <p className="text-xl text-[#F6F1EB]/60 font-light max-w-2xl">
              We create memories that become part of your legacy. Select an experience to begin the conversation.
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
                  <p className="text-[#F6F1EB]/70 text-lg leading-relaxed mb-8 font-light">{exp.description}</p>
                  <ApplicationDialog
                    defaultInterest={exp.title}
                    trigger={
                      <Button variant="outline" className="border-[#F6F1EB]/20 text-[#F6F1EB] hover:bg-[#F6F1EB] hover:text-[#0E0E0E] px-8 py-6 rounded-none min-w-[180px]">
                        Inquire Now
                      </Button>
                    }
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
