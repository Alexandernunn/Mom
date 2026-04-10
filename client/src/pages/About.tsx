import { motion } from "framer-motion";
import { FaultyTerminalBackground } from "@/components/FaultyTerminalBackground";

export default function About() {
  return (
    <div className="min-h-screen bg-[#0E0E0E]">

      {/* Header section with WebGL background */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <FaultyTerminalBackground
          tint="#1a6b8a"
          brightness={1.0}
          gridMul={[1.0, 1.0]}
          digitSize={14}
          timeScale={0.8}
          scanlineIntensity={0.55}
          flickerAmount={0.025}
          noiseAmp={0.35}
          chromaticAberration={0.25}
          dither={0.4}
          mouseStrength={0.8}
          curvature={0.06}
          glitchAmount={0.12}
          pageLoadAnimation={true}
          pause={false}
          mouseReact={true}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E0E0E]/70 via-transparent to-[#0E0E0E] pointer-events-none" />

        <div className="container max-w-4xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#C9A24D] uppercase tracking-widest text-sm font-medium mb-4 block">The Story</span>
            <h1 className="font-serif text-4xl md:text-6xl leading-tight">
              This is my Epix Era.<br/>
              <span className="text-[#F6F1EB]/50">A journey of taking my life back.</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Body content */}
      <div className="container max-w-4xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div className="aspect-[3/4] bg-white/5 relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2864&auto=format&fit=crop"
                alt="Portrait"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 opacity-80"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-6 text-lg font-light leading-relaxed text-[#F6F1EB]/80">
            <p>
              For years I was a wife, a mom, a girlfriend, a daughter, a sister, a friend… So much that somewhere along the way I forgot how to simply be <em>me</em>.
            </p>
            <p>
              Sometimes we get so caught up performing the roles attached to our titles that we forget who we were born to be. And when those titles are stripped away — we're left standing there trying to figure out who we are without them.
            </p>
            <p>
              That's what happened to me. The titles that once carried so much weight in my life disappeared, and suddenly I felt lost… scared… hurt… and confused all at once.
            </p>
            <p>
              But in that moment I made a decision. To rediscover myself. To grow. To learn who I am again — without the noise of titles.
            </p>
            <p>
              This is my <span className="text-[#C9A24D] italic">Epix Era</span>. A journey of taking my life back and becoming the woman God created me to be.
            </p>
            <p>
              So I made a bold choice — I'm exploring five countries on my own, moving at my own pace, reconnecting with the little girl inside me and discovering who she always dreamed of becoming.
            </p>
            <p>
              And guess what? I'm taking you with me.
            </p>

            <div className="pt-8 border-t border-white/10">
              <h3 className="font-serif text-2xl text-white mb-2">Get ready for the ride.</h3>
              <p className="text-sm text-[#F6F1EB]/60">Founder, The Epix Era™ · 5 Country Reinvention Series</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
