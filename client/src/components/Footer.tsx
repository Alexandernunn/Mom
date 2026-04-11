import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SiInstagram, SiYoutube, SiTiktok } from "react-icons/si";
import logoSrc from "@assets/88A518D3-7625-49B7-98A2-1C5F1B5906B1_1775914363475.png";

const FORMSPREE = "https://formspree.io/f/xlgoqjaa";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("pending");
    try {
      const res = await fetch(FORMSPREE, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, _subject: "New subscriber – Epix Era" }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer className="bg-[#050505] pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
        <div>
          <h3 className="font-serif text-3xl md:text-4xl mb-6">Join the Inner Circle</h3>
          <p className="text-[#F6F1EB]/60 mb-8 max-w-md font-light">
            Receive curated insights on designing your next chapter. No spam, only essence.
          </p>

          <form onSubmit={handleSubmit} className="flex gap-4 max-w-md">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              disabled={status === "pending" || status === "success"}
              className="bg-transparent border-white/10 focus:border-[#C9A24D] text-[#F6F1EB] rounded-none h-12"
              data-testid="input-email"
            />
            <Button
              type="submit"
              disabled={status === "pending" || status === "success"}
              className="bg-[#C9A24D] text-[#0E0E0E] hover:bg-[#B08D3F] rounded-none h-12 px-8 font-medium"
              data-testid="button-subscribe"
            >
              {status === "pending" ? "Joining..." : status === "success" ? "Joined!" : "Join"}
            </Button>
          </form>
          {status === "error" && (
            <p className="mt-2 text-red-400 text-sm">Something went wrong. Please try again.</p>
          )}
        </div>

        <div className="flex flex-col justify-between">
          <div className="mb-8">
            <img src={logoSrc} alt="Epix Era" className="h-16 w-auto" />
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-serif text-[#C9A24D] mb-4">Explore</h4>
              <ul className="space-y-2 text-sm text-[#F6F1EB]/60">
                <li>
                  <Link href="/about">
                    <span className="hover:text-[#F6F1EB] cursor-pointer transition-colors" data-testid="footer-link-about">About</span>
                  </Link>
                </li>
                <li>
                  <Link href="/coaching">
                    <span className="hover:text-[#F6F1EB] cursor-pointer transition-colors" data-testid="footer-link-coaching">Coaching</span>
                  </Link>
                </li>
                <li>
                  <Link href="/experiences">
                    <span className="hover:text-[#F6F1EB] cursor-pointer transition-colors" data-testid="footer-link-experiences">Experiences</span>
                  </Link>
                </li>
                <li>
                  <Link href="/shop">
                    <span className="hover:text-[#F6F1EB] cursor-pointer transition-colors" data-testid="footer-link-shop">Shop</span>
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif text-[#C9A24D] mb-4">Connect</h4>
              <ul className="space-y-3 text-sm text-[#F6F1EB]/60">
                <li>
                  <a
                    href="https://www.instagram.com/epixnichole?igsh=dHlxeWt1Z2JmNmM%3D&utm_source=qr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#C9A24D] transition-colors"
                    data-testid="link-instagram"
                  >
                    <SiInstagram className="w-4 h-4" />
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://youtube.com/@theepixera?si=CkSeQ-SQCmzoWjX-"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#C9A24D] transition-colors"
                    data-testid="link-youtube"
                  >
                    <SiYoutube className="w-4 h-4" />
                    YouTube
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.tiktok.com/@epixera?_r=1&_t=ZP-95RYhVnxDmo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#C9A24D] transition-colors"
                    data-testid="link-tiktok"
                  >
                    <SiTiktok className="w-4 h-4" />
                    TikTok
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 text-xs text-[#F6F1EB]/30 font-light">
            © {new Date().getFullYear()} The Epix Era™. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
