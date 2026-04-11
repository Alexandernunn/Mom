import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import { ApplicationDialog } from "@/components/ApplicationDialog";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { FancyButton } from "@/components/FancyButton";
import visionVideo from "@assets/7ae907db8c5cb54c30d28de890ed9e33_720w_1775814283039.mp4";

export default function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="min-h-screen bg-[#0E0E0E] relative">
      <AnimatedBackground />

      {/* Hero Section */}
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
      </section>

      {/* Designing Life + Video */}
      <section className="py-32 relative overflow-hidden bg-[#050505]">
        <div className="container max-w-7xl mx-auto px-6 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="text-left"
            >
              <motion.span variants={fadeInUp} className="block text-[#C9A24D] tracking-[0.3em] text-sm uppercase mb-6">
                Welcome to The Epix Era™
              </motion.span>
              <motion.h1 variants={fadeInUp} className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium leading-tight mb-8">
                Designing life <br />
                <span className="italic text-[#F6F1EB]/90">as an experience.</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg text-[#F6F1EB]/70 max-w-md font-light mb-12 leading-relaxed">
                For women entering their next chapter. Not a pivot. A masterpiece.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-5">
                <Link href="/experiences">
                  <FancyButton variant="primary" showArrow data-testid="button-enter-era">
                    Enter Your Epix Era
                  </FancyButton>
                </Link>
                <ApplicationDialog
                  trigger={
                    <FancyButton variant="outline" data-testid="button-book-experience">
                      Book an Experience
                    </FancyButton>
                  }
                />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
              className="relative"
              data-testid="container-vision-video"
            >
              <video
                src={visionVideo}
                autoPlay
                loop
                muted
                playsInline
                data-testid="video-vision"
                className="relative w-full h-auto rounded-sm object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intro Strip — Reset / Travel / Thrive */}
      <section className="bg-[#0E0E0E] border-y border-[#C9A24D]/15">
        <div className="container max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#C9A24D]/15">
            {[
              { word: "Reset", desc: "For women ready to reinvent" },
              { word: "Travel", desc: "For women craving freedom and expansion" },
              { word: "Thrive", desc: "For women choosing their next era on purpose" }
            ].map(({ word, desc }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                viewport={{ once: true }}
                className="py-10 text-center px-8"
              >
                <span className="block font-serif text-4xl text-[#C9A24D] mb-2">{word}</span>
                <span className="text-[#F6F1EB]/55 text-sm tracking-wide">{desc}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Do */}
      <section className="py-32 bg-[#050505]">
        <div className="container max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <div className="aspect-[3/4] overflow-hidden bg-white/5 relative group">
              <img
                src="https://images.unsplash.com/photo-1493606274436-5388c42289eb?q=80&w=2600&auto=format&fit=crop"
                alt="Minimalist Architecture"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
              />
              <div className="absolute inset-0 bg-[#0E0E0E]/20" />
            </div>
          </motion.div>

          <div className="order-1 md:order-2">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-4xl md:text-5xl mb-6">I don't coach. <br />I don't hustle. <br /><span className="text-[#6B0F1A]">I curate.</span></h2>
              <p className="text-[#F6F1EB]/70 mb-8 leading-relaxed">
                We strip away the obligations that no longer serve you to reveal the masterpiece underneath. This isn't about fixing you. It's about revealing who you've always been waiting to become.
              </p>
              <Link href="/about">
                <span className="inline-flex items-center text-[#C9A24D] uppercase tracking-widest text-sm hover:text-white transition-colors cursor-pointer group">
                  Read the Manifest <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Epix Era Reset — framework */}
      <section className="py-32 bg-[#0E0E0E]">
        <div className="container max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="block text-[#C9A24D] uppercase tracking-[0.3em] text-sm mb-4">Epix Era Reset</span>
            <h2 className="font-serif text-4xl md:text-5xl mb-4">Your reset is not random.<br /><span className="italic text-[#F6F1EB]/70">It is intentional rebuilding.</span></h2>
            <p className="text-[#F6F1EB]/55 max-w-xl leading-relaxed">
              The Epix Era Reset is for women who are ready to release what no longer fits, shift their internal world, and create a more powerful external life.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* What it helps you do */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="border border-[#C9A24D]/20 bg-white/[0.025] p-8"
            >
              <h3 className="font-serif text-2xl mb-6">What a Reset helps you do</h3>
              <ul className="space-y-4">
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
                    <span className="text-[#F6F1EB]/75 font-light">{item}</span>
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
              <h3 className="font-serif text-2xl mb-2">The Epix Era Framework</h3>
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
                  className="border border-[#C9A24D]/15 bg-white/[0.02] p-6"
                >
                  <span className="text-[#C9A24D] uppercase tracking-widest text-xs font-medium block mb-2">
                    {num} · {label}
                  </span>
                  <p className="text-[#F6F1EB]/65 font-light leading-relaxed text-sm">{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="text-center mt-16">
            <Link href="/shop">
              <FancyButton variant="gold" showArrow data-testid="button-start-reset">
                Start The Reset — $97
              </FancyButton>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32 bg-[#050505]">
        <div className="container max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <span className="block text-[#C9A24D] uppercase tracking-[0.3em] text-sm mb-4">How It Works</span>
            <h2 className="font-serif text-4xl md:text-5xl">What to expect after booking</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                className="border border-[#C9A24D]/15 bg-white/[0.025] p-8"
              >
                <span className="font-serif text-3xl text-[#C9A24D]/50 block mb-4">{num}</span>
                <h3 className="font-serif text-xl text-[#F6F1EB] mb-3">{title}</h3>
                <p className="text-[#F6F1EB]/60 font-light leading-relaxed text-sm">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-[#0E0E0E] border-t border-white/5">
        <div className="container max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <span className="block text-[#C9A24D] uppercase tracking-[0.3em] text-sm mb-4">Client Experience</span>
            <h2 className="font-serif text-4xl md:text-5xl">What women are saying</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { quote: "I got more clarity in one session than I had in months. I left feeling lighter, stronger, and finally ready to move.", name: "Client Name", session: "Mindset Shift Call" },
              { quote: "This wasn't surface-level coaching. It helped me see the version of myself I had been avoiding, and now I finally have direction.", name: "Client Name", session: "Epix Era Deep Dive" },
              { quote: "The moving abroad session made the dream feel real. I left with clarity, confidence, and a plan I could actually start.", name: "Client Name", session: "Moving Abroad Coaching" }
            ].map(({ quote, name, session }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, duration: 0.7 }}
                viewport={{ once: true }}
                className="border border-[#C9A24D]/15 bg-white/[0.025] p-8 flex flex-col justify-between"
              >
                <p className="text-[#F6F1EB]/70 font-light leading-relaxed mb-6 italic">"{quote}"</p>
                <div>
                  <span className="block text-[#F6F1EB] font-medium text-sm">{name}</span>
                  <span className="block text-[#C9A24D]/70 text-xs uppercase tracking-widest mt-1">{session}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative overflow-hidden border-y border-[#C9A24D]/20 bg-gradient-to-br from-[#C9A24D]/10 via-transparent to-[#6B0F1A]/10">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.5), transparent)"
          }}
        />
        <div className="container max-w-3xl mx-auto px-6 py-28 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="block text-[#C9A24D] uppercase tracking-[0.3em] text-sm mb-6">The Epix Era</span>
            <h2 className="font-serif text-4xl md:text-6xl mb-6">Stop circling the life<br /><span className="italic text-[#F6F1EB]/80">you want.</span></h2>
            <p className="text-[#F6F1EB]/60 max-w-xl mx-auto font-light leading-relaxed mb-10">
              This is the moment you stop waiting for perfect timing and start choosing yourself with intention. Your next era begins when you decide it does.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <ApplicationDialog
                trigger={
                  <FancyButton variant="gold" showArrow data-testid="button-cta-begin">
                    Begin Your Reset
                  </FancyButton>
                }
              />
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
