import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertSubscriberSchema, type InsertSubscriber } from "@shared/schema";
import { useCreateSubscriber } from "@/hooks/use-subscribers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SiInstagram, SiYoutube, SiTiktok } from "react-icons/si";

export function Footer() {
  const { mutate, isPending } = useCreateSubscriber();
  
  const form = useForm<InsertSubscriber>({
    resolver: zodResolver(insertSubscriberSchema),
    defaultValues: { email: "" }
  });

  const onSubmit = (data: InsertSubscriber) => {
    mutate(data, {
      onSuccess: () => form.reset()
    });
  };

  return (
    <footer className="bg-[#050505] pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
        <div>
          <h3 className="font-serif text-3xl md:text-4xl mb-6">Join the Inner Circle</h3>
          <p className="text-[#F6F1EB]/60 mb-8 max-w-md font-light">
            Receive curated insights on designing your next chapter. No spam, only essence.
          </p>
          
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-4 max-w-md">
            <Input 
              {...form.register("email")}
              placeholder="Your email address" 
              className="bg-transparent border-white/10 focus:border-[#C9A24D] text-[#F6F1EB] rounded-none h-12"
            />
            <Button 
              type="submit" 
              disabled={isPending}
              className="bg-[#C9A24D] text-[#0E0E0E] hover:bg-[#B08D3F] rounded-none h-12 px-8 font-medium"
            >
              {isPending ? "Joining..." : "Join"}
            </Button>
          </form>
          {form.formState.errors.email && (
            <p className="mt-2 text-red-400 text-sm">{form.formState.errors.email.message}</p>
          )}
        </div>

        <div className="flex flex-col justify-between">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-serif text-[#C9A24D] mb-4">Explore</h4>
              <ul className="space-y-2 text-sm text-[#F6F1EB]/60">
                <li className="hover:text-[#F6F1EB] cursor-pointer">About</li>
                <li className="hover:text-[#F6F1EB] cursor-pointer">Experiences</li>
                <li className="hover:text-[#F6F1EB] cursor-pointer">Shop</li>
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
