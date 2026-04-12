import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Link } from "wouter";
import { FancyButton } from "@/components/FancyButton";
import portraitImg from "@assets/88A518D3-7625-49B7-98A2-1C5F1B5906B1_1775914363475.png";
import { ApplicationDialog } from "@/components/ApplicationDialog";

export default function About() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-[#0E0E0E] pt-28">
      <section className="relative pt-40 pb-24 bg-[#0E0E0E]">
        <div className="container max-w-4xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#C9A24D] uppercase tracking-widest text-sm font-medium mb-4 block">The Philosophy</span>
            <h1 className="font-serif text-4xl md:text-6xl leading-tight">
              I design experiences—<br/>
              <span className="text-[#F6F1EB]/50">not lives that feel like obligations.</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <div className="container max-w-4xl mx-auto px-6 pb-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div className="aspect-[3/4] bg-white/5 relative overflow-hidden">
              <img
                src={portraitImg}
                alt="Portrait"
                className="w-full h-full object-cover hover:grayscale transition-all duration-1000 opacity-80"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-8 text-lg font-light leading-relaxed text-[#F6F1EB]/80">
            <p>
              For years, I followed the script. I built the career, I nurtured the relationships, I maintained the image. But beneath the polished surface, I was drowning in "shoulds."
            </p>
            <p>
              I realized that true luxury isn't about what you own—it's about how you experience your time. It's about autonomy. It's about the audacity to say no to the good so you can say yes to the <span className="text-[#C9A24D] italic">epix</span>.
            </p>
            <p>
              My work is dedicated to the woman who is ready to stop performing and start living. We don't just fix your schedule; we redesign your entire relationship with existence.
            </p>

            <div className="pt-8 border-t border-white/10">
              <div className="font-serif text-lg text-[#F6F1EB]/80 italic leading-none">
                <div>XoXo</div>
                <div className="mt-1">Nichole</div>
              </div>
              <h3 className="font-serif text-2xl text-white mb-2 mt-6">Join me in the arena.</h3>
              <p className="text-sm text-[#F6F1EB]/60">Founder, The Epix Era™</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
