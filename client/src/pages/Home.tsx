import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Check } from "lucide-react";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { FancyButton } from "@/components/FancyButton";
import heroVideo from "@assets/copy_9842C125-5E3F-49D7-98FA-5F4DE81C03D1_1775890812122.mp4";
import sideVideo from "@assets/FullSizeRender_1775891196534.mp4";

export default function Home() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "video";
    link.href = heroVideo;
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0E0E0E] relative">
      <AnimatedBackground />

      {/* Hero Section */}
      <section className="relative min-h-screen h-[100dvh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <iframe
            src="https://p.superdesign.dev/draft/34f048ec-7743-4724-a5d3-dd44b6b01058"
            className="absolute inset-0 w-full h-full border-0 pointer-events-none"
            style={{ zIndex: 0 }}
            allow="autoplay"
            title="Hero Background"
          />

          {/* Mobile overlay layout (hidden on lg+) */}
          <div className="absolute inset-0 z-[5] opacity-55 lg:hidden">
            <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: "14%" }}>
              <video src={sideVideo} autoPlay loop muted playsInline preload="none" className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 overflow-hidden" style={{ width: "68%", zIndex: 2 }}>
              <video src={heroVideo} autoPlay loop muted playsInline preload="auto" className="w-full h-full object-cover" style={{ objectPosition: "top" }} />
            </div>
            <div className="absolute inset-y-0 right-0 overflow-hidden" style={{ width: "14%" }}>
              <video src={sideVideo} autoPlay loop muted playsInline preload="none" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Desktop grid layout (hidden below lg) */}
          <div className="absolute inset-0 z-[5] opacity-55 hidden lg:grid" style={{ gridTemplateColumns: "1fr 1.8fr 1fr", minWidth: 0 }}>
            <div className="min-w-0 overflow-hidden">
              <video src={sideVideo} autoPlay loop muted playsInline preload="none" className="w-full h-full object-cover" />
            </div>
            <div className="min-w-0 overflow-hidden">
              <video src={heroVideo} autoPlay loop muted playsInline preload="auto" className="w-full h-full object-cover" style={{ objectPosition: "top" }} />
            </div>
            <div className="min-w-0 overflow-hidden">
              <video src={sideVideo} autoPlay loop muted playsInline preload="none" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E0E0E]/60 via-transparent to-[#0E0E0E] z-[1] pointer-events-none" />
        </div>
      </section>

      {/* Intro Strip — Transform / Travel / Thrive */}
      <section className="bg-[#0E0E0E] border-y border-[#C9A24D]/15">
        <div className="container max-w-5xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#C9A24D]/15">
            {[
              { word: "Transform", desc: "For women ready to reinvent" },
              { word: "Travel", desc: "For women craving freedom and expansion" },
              { word: "Thrive", desc: "For women choosing their next era on purpose" }
            ].map(({ word, desc }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                viewport={{ once: true }}
                className="py-7 md:py-10 text-center px-6 md:px-8"
              >
                <span className="block font-serif text-3xl md:text-4xl text-[#C9A24D] mb-2">{word}</span>
                <span className="text-[#F6F1EB]/55 text-sm tracking-wide">{desc}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Epix Era Transform — framework */}
      <section className="py-16 md:py-32 bg-[#0E0E0E]">
        <div className="container max-w-5xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 md:mb-16"
          >
            <span className="block text-[#C9A24D] uppercase tracking-[0.3em] text-xs md:text-sm mb-3 md:mb-4">Epix Era Transform</span>
            <h2 className="font-serif text-3xl md:text-5xl mb-3 md:mb-4">Your transform is not random.<br /><span className="italic text-[#F6F1EB]/70">It is intentional rebuilding.</span></h2>
            <p className="text-[#F6F1EB]/55 max-w-xl leading-relaxed text-sm md:text-base">
              The Epix Era Transform is for women who are ready to release what no longer fits, shift their internal world, and create a more powerful external life.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
            {/* What it helps you do */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="border border-[#C9A24D]/20 bg-white/[0.025] p-5 md:p-8"
            >
              <h3 className="font-serif text-xl md:text-2xl mb-5 md:mb-6">What a Transform helps you do</h3>
              <ul className="space-y-3 md:space-y-4">
                {[
                  "Clarity on your next chapter",
                  "Shedding obligation & guilt",
                  "Designing a life of luxury & ease",
                  "Curated personal brand alignment",
                  "Exclusive network access",
                  "Your legacy defined"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#C9A24D]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-[#C9A24D]" />
                    </div>
                    <span className="text-[#F6F1EB]/75 font-light text-sm md:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Framework steps */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              viewport={{ once: true }}
              className="flex flex-col gap-4"
            >
              <h3 className="font-serif text-xl md:text-2xl mb-2">The Epix Era Framework</h3>
              {[
                { num: "01", label: "Release", desc: "Let go of what is draining you, delaying you, or shrinking your next chapter." },
                { num: "02", label: "Rebuild", desc: "Create a stronger internal foundation rooted in self-trust, vision, and intention." },
                { num: "03", label: "Reinvent", desc: "Step into a lifestyle, identity, and future that reflects the woman you are becoming." }
              ].map(({ num, label, desc }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.12, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="border border-[#C9A24D]/15 bg-white/[0.02] p-5 md:p-6"
                >
                  <span className="text-[#C9A24D] uppercase tracking-widest text-xs font-medium block mb-2">
                    {num} · {label}
                  </span>
                  <p className="text-[#F6F1EB]/65 font-light leading-relaxed text-sm">{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="text-center mt-10 md:mt-16">
            <Link href="/shop">
              <FancyButton variant="gold" showArrow data-testid="button-start-reset">
                Start The Transform — $97
              </FancyButton>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-32 bg-[#050505]">
        <div className="container max-w-5xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 md:mb-14"
          >
            <span className="block text-[#C9A24D] uppercase tracking-[0.3em] text-xs md:text-sm mb-3 md:mb-4">How It Works</span>
            <h2 className="font-serif text-3xl md:text-5xl">What to expect after booking</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {[
              { num: "01.", title: "Book your session", desc: "Select the call that fits your season and lock in your spot." },
              { num: "02.", title: "Receive your details", desc: "You'll get your confirmation, session information, and any prep needed." },
              { num: "03.", title: "Show up ready", desc: "Come open, honest, and willing to move differently than before." }
            ].map(({ num, title, desc }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, duration: 0.7 }}
                viewport={{ once: true }}
                className="border border-[#C9A24D]/15 bg-white/[0.025] p-6 md:p-8"
              >
                <span className="font-serif text-2xl md:text-3xl text-[#C9A24D]/50 block mb-3 md:mb-4">{num}</span>
                <h3 className="font-serif text-lg md:text-xl text-[#F6F1EB] mb-2 md:mb-3">{title}</h3>
                <p className="text-[#F6F1EB]/60 font-light leading-relaxed text-sm">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-32 bg-[#0E0E0E] border-t border-white/5">
        <div className="container max-w-5xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 md:mb-14"
          >
            <span className="block text-[#C9A24D] uppercase tracking-[0.3em] text-xs md:text-sm mb-3 md:mb-4">Client Experience</span>
            <h2 className="font-serif text-3xl md:text-5xl">What women are saying</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {[
              { name: "Sharese Chapman", quote: "I got more clarity in one session than I had in months. I left feeling lighter, stronger, and finally ready to move." },
              { name: "Jessica Marshall", quote: "This wasn't surface-level coaching. It helped me see the version of myself I had been avoiding, and now I finally have direction." },
              { name: "Amber Dixon", quote: "The moving abroad session made the dream feel real. I left with clarity, confidence, and a plan I could actually start." }
            ].map(({ name, quote }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, duration: 0.7 }}
                viewport={{ once: true }}
                className="border border-[#C9A24D]/15 bg-white/[0.025] p-6 md:p-8 flex flex-col justify-between"
              >
                <p className="text-[#F6F1EB]/70 font-light leading-relaxed mb-5 md:mb-6 italic text-sm md:text-base">"{quote}"</p>
                <div>
                  <p className="text-[#F6F1EB] text-sm font-medium mb-1">{name}</p>
                  <span className="text-[#C9A24D] text-lg tracking-widest">★★★★★</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#0E0E0E]">
        <div className="container max-w-3xl mx-auto px-4 md:px-6 py-16 md:py-28 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-6xl mb-5 md:mb-6">Stop circling the life<br /><span className="italic text-[#F6F1EB]/80">you want.</span></h2>
            <p className="text-[#F6F1EB]/60 max-w-xl mx-auto font-light leading-relaxed mb-8 md:mb-10 text-sm md:text-base">
              This is the moment you stop waiting for perfect timing and start choosing yourself with intention. Your next era begins when you decide it does.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-5 justify-center">
              <a href="https://cal.com/theepixera/15min" target="_blank" rel="noopener noreferrer">
                <FancyButton variant="gold" showArrow data-testid="button-cta-begin">
                  Begin Your Transform
                </FancyButton>
              </a>
              <Link href="/experiences">
                <FancyButton variant="outline" data-testid="button-cta-explore">
                  Explore the Coaching Suite
                </FancyButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
