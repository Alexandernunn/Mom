import { motion } from "framer-motion";
import { Link } from "wouter";
import { useRef, useState } from "react";
import { ArrowRight, Check, Pause, Play } from "lucide-react";
import { ApplicationDialog } from "@/components/ApplicationDialog";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { FancyButton } from "@/components/FancyButton";
import visionVideo from "@assets/7ae907db8c5cb54c30d28de890ed9e33_720w_1775814283039.mp4";

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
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

      <section className="py-32 bg-[#0E0E0E] relative">
        <div className="container relative z-20 px-6 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeInUp} className="block text-[#C9A24D] tracking-[0.3em] text-sm uppercase mb-6">
              Welcome to The Epix Era™
            </motion.span>

            <motion.h1 variants={fadeInUp} className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-tight mb-8">
              Designing life <br />
              <span className="italic text-[#F6F1EB]/90">as an experience.</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-[#F6F1EB]/70 max-w-2xl mx-auto font-light mb-12">
              For women entering their next chapter. Not a pivot. A masterpiece.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col md:flex-row gap-6 justify-center items-center">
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
        </div>
      </section>

      {/* What You Do */}
      <section className="py-32 bg-[#050505] border-y border-white/5">
        <div className="container max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            {/* Unsplash minimalist architecture/texture */}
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
                <h2 className="font-serif text-4xl md:text-5xl mb-6">I don’t coach. <br/>I don’t hustle. <br/><span className="text-[#6B0F1A]">I curate.</span></h2>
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

      {/* The Offer */}
      <section className="py-32 bg-[#0E0E0E]">
        <div className="container max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl mb-4">The Epix Era Reset™</h2>
            <p className="text-[#F6F1EB]/60">A foundational shift for the modern woman.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "Clarity on your next chapter",
              "Shedding obligation & guilt",
              "Designing a life of luxury & ease",
              "Curated personal brand alignment",
              "Exclusive network access",
              "Your legacy defined"
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 p-6 border border-white/5 hover:border-[#C9A24D]/50 transition-colors bg-[#050505]"
              >
                <div className="w-8 h-8 rounded-full bg-[#C9A24D]/10 flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 text-[#C9A24D]" />
                </div>
                <span className="text-[#F6F1EB]/90 font-light">{item}</span>
              </motion.div>
            ))}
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

      {/* Globe & Pinterest Mood Board */}
      <section className="py-32 bg-[#050505] border-t border-white/5">
        <div className="container max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#C9A24D] uppercase tracking-[0.3em] text-sm block mb-4">The Vision</span>
            <h2 className="font-serif text-4xl md:text-5xl">A world without limits.</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="relative group cursor-pointer mx-auto"
            style={{ width: 720, maxWidth: "100%" }}
            onMouseEnter={() => { videoRef.current?.pause(); setPaused(true); }}
            onMouseLeave={() => { videoRef.current?.play(); setPaused(false); }}
            onClick={() => {
              if (paused) { videoRef.current?.play(); setPaused(false); }
              else { videoRef.current?.pause(); setPaused(true); }
            }}
            data-testid="container-vision-video"
          >
            <video
              ref={videoRef}
              src={visionVideo}
              autoPlay
              loop
              muted
              playsInline
              data-testid="video-vision"
              className="w-full h-auto rounded-sm object-cover"
            />
            <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${paused ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
              <div className="w-14 h-14 rounded-full bg-black/60 border border-white/20 flex items-center justify-center backdrop-blur-sm">
                {paused
                  ? <Play className="w-5 h-5 text-white ml-1" />
                  : <Pause className="w-5 h-5 text-white" />
                }
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
