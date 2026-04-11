import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

const FORMSPREE = "https://formspree.io/f/xlgoqjaa";

interface ApplicationDialogProps {
  trigger?: React.ReactNode;
  defaultInterest?: string;
}

export function ApplicationDialog({ trigger, defaultInterest = "General Inquiry" }: ApplicationDialogProps) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [fields, setFields] = useState({
    name: "",
    email: "",
    interest: defaultInterest,
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("pending");
    try {
      const res = await fetch(FORMSPREE, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...fields, _subject: `Application – ${fields.interest} – Epix Era` }),
      });
      if (res.ok) {
        setStatus("success");
        setFields({ name: "", email: "", interest: defaultInterest, message: "" });
        setTimeout(() => {
          setOpen(false);
          setStatus("idle");
        }, 1800);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || <Button variant="outline">Apply Now</Button>}
      </DialogTrigger>
      <DialogContent className="bg-[#0E0E0E] border-[#C9A24D]/20 text-[#F6F1EB] max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-[#C9A24D]">Application Request</DialogTitle>
        </DialogHeader>

        {status === "success" ? (
          <p className="text-center text-[#C9A24D] font-serif text-lg py-8">
            Thank you — we'll be in touch soon.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[#F6F1EB]/60">Full Name</label>
              <Input
                name="name"
                value={fields.name}
                onChange={handleChange}
                required
                disabled={status === "pending"}
                className="bg-white/5 border-white/10 focus:border-[#C9A24D]"
                data-testid="input-name"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[#F6F1EB]/60">Email Address</label>
              <Input
                name="email"
                type="email"
                value={fields.email}
                onChange={handleChange}
                required
                disabled={status === "pending"}
                className="bg-white/5 border-white/10 focus:border-[#C9A24D]"
                data-testid="input-email"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[#F6F1EB]/60">Interest</label>
              <Input
                name="interest"
                value={fields.interest}
                onChange={handleChange}
                disabled={status === "pending"}
                className="bg-white/5 border-white/10 focus:border-[#C9A24D]"
                data-testid="input-interest"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[#F6F1EB]/60">Your Story (Brief)</label>
              <Textarea
                name="message"
                value={fields.message}
                onChange={handleChange}
                disabled={status === "pending"}
                className="bg-white/5 border-white/10 focus:border-[#C9A24D] min-h-[100px]"
                data-testid="input-message"
              />
            </div>

            {status === "error" && (
              <p className="text-red-400 text-xs">Something went wrong. Please try again.</p>
            )}

            <Button
              type="submit"
              disabled={status === "pending"}
              className="w-full bg-[#6B0F1A] hover:bg-[#8B1523] text-white rounded-none h-12 mt-4"
              data-testid="button-submit"
            >
              {status === "pending" ? "Submitting..." : "Submit Application"}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
