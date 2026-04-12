import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertCircle } from "lucide-react";
import logoSrc from "@assets/88A518D3-7625-49B7-98A2-1C5F1B5906B1_1775914363475.png";

declare global {
  interface Window {
    paypal?: {
      createInstance: (options: {
        clientId: string;
        components?: string[];
        pageType?: string;
        locale?: string;
      }) => Promise<{
        findEligibleMethods: (opts: { currencyCode: string }) => Promise<{
          isEligible: (method: string) => boolean;
        }>;
        createPayPalOneTimePaymentSession: (callbacks: {
          onApprove: (data: { orderId: string }) => Promise<void>;
          onCancel: (data: unknown) => void;
          onError: (error: unknown) => void;
        }) => {
          start: (
            opts: { presentationMode: string },
            createOrder: Promise<{ orderId: string }>
          ) => Promise<void>;
        };
      }>;
    };
  }
}

// PayPal SDK v6 URL — determined by which Client ID is configured.
// Live client IDs use www.paypal.com; sandbox IDs use www.sandbox.paypal.com.
// Switch to the sandbox URL if testing with a sandbox client ID.
const PAYPAL_SDK_URL = "https://www.paypal.com/web-sdk/v6/core";

export interface CheckoutProduct {
  /** Must match a key in the server-side PRODUCT_CATALOG */
  productId: string;
  name: string;
  price: number;
  type: "digital" | "physical";
}

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
  product: CheckoutProduct;
}

type Step = "form" | "payment" | "success" | "error";

interface FormData {
  email: string;
  phone: string;
  fullName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

const emptyForm: FormData = {
  email: "",
  phone: "",
  fullName: "",
  address: "",
  city: "",
  state: "",
  zip: "",
  country: "US",
};

function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
}: {
  label: string;
  name: keyof FormData;
  type?: string;
  value: string;
  onChange: (name: keyof FormData, val: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="space-y-1">
      <label className="text-xs uppercase tracking-wider text-[#F6F1EB]/60 block">
        {label}
      </label>
      <Input
        type={type}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        required
        placeholder={placeholder}
        className="bg-white/5 border-white/10 focus:border-[#C9A24D] text-[#F6F1EB] rounded-none h-10 placeholder:text-[#F6F1EB]/25"
        data-testid={`input-checkout-${name}`}
      />
    </div>
  );
}

function PayPalV6Button({
  product,
  formData,
  onSuccess,
  onError,
}: {
  product: CheckoutProduct;
  formData: FormData;
  onSuccess: () => void;
  onError: (msg?: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const clientId = import.meta.env.VITE_PAYPAL_CLIENT_ID;

  useEffect(() => {
    if (!clientId) {
      setLoading(false);
      return;
    }

    let mounted = true;

    const loadScript = (): Promise<void> =>
      new Promise((resolve, reject) => {
        if (document.getElementById("paypal-v6-sdk")) {
          resolve();
          return;
        }
        const script = document.createElement("script");
        script.id = "paypal-v6-sdk";
        script.src = PAYPAL_SDK_URL;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error("Failed to load PayPal SDK"));
        document.head.appendChild(script);
      });

    async function init() {
      try {
        await loadScript();
        if (!mounted || !window.paypal) return;

        const sdkInstance = await window.paypal.createInstance({
          clientId,
          components: ["paypal-payments"],
          pageType: "checkout",
        });

        if (!mounted) return;

        const methods = await sdkInstance.findEligibleMethods({ currencyCode: "USD" });

        if (!mounted) return;

        if (!methods.isEligible("paypal")) {
          onError("PayPal is not available. Please contact us to complete your purchase.");
          setLoading(false);
          return;
        }

        const session = sdkInstance.createPayPalOneTimePaymentSession({
          onApprove: async (data) => {
            try {
              const res = await fetch("/api/paypal/capture-order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ orderId: data.orderId }),
              });
              if (!res.ok) throw new Error("Capture failed");
              onSuccess();
            } catch {
              onError("Payment could not be completed. Please try again.");
            }
          },
          onCancel: () => {
            onError("Payment cancelled. Click 'Try Again' to retry.");
          },
          onError: () => {
            onError("Something went wrong with PayPal. Please try again.");
          },
        });

        if (containerRef.current && mounted) {
          const btn = document.createElement("paypal-button");
          containerRef.current.innerHTML = "";
          containerRef.current.appendChild(btn);

          btn.addEventListener("click", () => {
            // productId is sent — server looks up the authoritative price
            const createOrderPromise = fetch("/api/paypal/create-order", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                productId: product.productId,
                ...(product.type === "physical" && formData.address
                  ? {
                      shipping: {
                        name: { full_name: formData.fullName },
                        address: {
                          address_line_1: formData.address,
                          admin_area_2: formData.city,
                          admin_area_1: formData.state,
                          postal_code: formData.zip,
                          country_code: formData.country || "US",
                        },
                      },
                    }
                  : {}),
              }),
            })
              .then((r) => r.json())
              .then((d: { id: string }) => ({ orderId: d.id }));

            // Force popup — no redirects
            session
              .start({ presentationMode: "popup" }, createOrderPromise)
              .catch(() => onError("Payment start failed. Please try again."));
          });

          setLoading(false);
        }
      } catch {
        if (mounted) onError("Failed to load PayPal. Please refresh and try again.");
        setLoading(false);
      }
    }

    init();

    return () => {
      mounted = false;
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, []);

  if (!clientId) {
    return (
      <div className="text-center py-8 space-y-3">
        <AlertCircle className="w-10 h-10 text-[#C9A24D] mx-auto" />
        <p className="text-[#F6F1EB]/70 text-sm">
          Payment is not yet configured. Please contact us to complete your purchase.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <img src={logoSrc} alt="The Epix Era" className="h-16 w-auto mx-auto" />
        <p className="text-[#F6F1EB]/60 text-sm">Secure checkout via PayPal</p>
      </div>

      <div className="border-t border-white/10 pt-4 space-y-2">
        <div className="flex justify-between text-sm text-[#F6F1EB]/70">
          <span>{product.name}</span>
          <span className="text-[#C9A24D]">${product.price.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-xs text-[#F6F1EB]/40">
          <span>{formData.email}</span>
          <span>{formData.phone}</span>
        </div>
      </div>

      {loading && (
        <div className="flex justify-center py-6">
          <div className="w-6 h-6 border-2 border-[#C9A24D] border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      <div ref={containerRef} className={loading ? "hidden" : "w-full"} />
    </div>
  );
}

export function CheckoutModal({ open, onClose, product }: CheckoutModalProps) {
  const [step, setStep] = useState<Step>("form");
  const [form, setForm] = useState<FormData>(emptyForm);
  const [errorMsg, setErrorMsg] = useState("");

  const handleField = (name: keyof FormData, val: string) => {
    setForm((prev) => ({ ...prev, [name]: val }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const handleSuccess = () => setStep("success");

  const handleError = (msg?: string) => {
    setErrorMsg(msg || "Something went wrong. Please try again.");
    setStep("error");
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep("form");
      setForm(emptyForm);
      setErrorMsg("");
    }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent className="bg-[#0E0E0E] border border-[#C9A24D]/20 text-[#F6F1EB] max-w-lg p-0 gap-0 rounded-none overflow-hidden">
        <div className="flex items-center justify-between px-8 pt-8 pb-4 border-b border-white/5">
          <div>
            <p className="text-[#C9A24D] uppercase tracking-[0.3em] text-xs mb-1">
              {product.type === "digital" ? "Digital Product" : "Merchandise"}
            </p>
            <h2 className="font-serif text-xl text-[#F6F1EB]">{product.name}</h2>
          </div>
          <span className="text-[#C9A24D] font-light text-xl">${product.price.toFixed(2)}</span>
        </div>

        <div className="px-8 py-6">
          <AnimatePresence mode="wait">
            {step === "form" && (
              <motion.form
                key="form"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.25 }}
                onSubmit={handleFormSubmit}
                className="space-y-4"
              >
                <p className="text-[#F6F1EB]/50 text-xs uppercase tracking-widest mb-2">
                  Contact Information
                </p>
                <Field label="Email Address" name="email" type="email" value={form.email} onChange={handleField} placeholder="you@example.com" />
                <Field label="Phone Number" name="phone" type="tel" value={form.phone} onChange={handleField} placeholder="+1 (555) 000-0000" />

                {product.type === "physical" && (
                  <>
                    <p className="text-[#F6F1EB]/50 text-xs uppercase tracking-widest pt-2 mb-2">
                      Shipping Address
                    </p>
                    <Field label="Full Name" name="fullName" value={form.fullName} onChange={handleField} />
                    <Field label="Street Address" name="address" value={form.address} onChange={handleField} />
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="City" name="city" value={form.city} onChange={handleField} />
                      <Field label="State" name="state" value={form.state} onChange={handleField} />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="ZIP Code" name="zip" value={form.zip} onChange={handleField} />
                      <Field label="Country" name="country" value={form.country} onChange={handleField} placeholder="US" />
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  data-testid="button-checkout-continue"
                  className="w-full mt-4 h-12 bg-[#C9A24D] text-[#0E0E0E] uppercase tracking-widest text-sm font-bold hover:bg-[#b8913c] transition-colors"
                >
                  Continue to Payment
                </button>
              </motion.form>
            )}

            {step === "payment" && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.25 }}
              >
                <PayPalV6Button
                  product={product}
                  formData={form}
                  onSuccess={handleSuccess}
                  onError={handleError}
                />
                <button
                  onClick={() => setStep("form")}
                  className="mt-4 text-xs text-[#F6F1EB]/40 hover:text-[#F6F1EB]/70 transition-colors w-full text-center"
                >
                  ← Back to contact info
                </button>
              </motion.div>
            )}

            {step === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="text-center py-8 space-y-5"
              >
                <CheckCircle className="w-14 h-14 text-[#C9A24D] mx-auto" />
                <div>
                  <h3 className="font-serif text-2xl text-[#F6F1EB] mb-2">Order Confirmed</h3>
                  <p className="text-[#F6F1EB]/60 text-sm leading-relaxed">
                    Thank you for your purchase of{" "}
                    <span className="text-[#C9A24D]">{product.name}</span>.{" "}
                    {product.type === "digital"
                      ? "You'll receive your digital product details at your email shortly."
                      : "Your order is being prepared and will ship to the address provided."}
                  </p>
                </div>
                <p className="text-[#F6F1EB]/40 text-xs">{form.email}</p>
                <button
                  onClick={handleClose}
                  data-testid="button-checkout-close-success"
                  className="mt-2 px-8 py-3 border border-[#C9A24D]/40 text-[#C9A24D] text-sm uppercase tracking-widest hover:bg-[#C9A24D]/10 transition-colors"
                >
                  Close
                </button>
              </motion.div>
            )}

            {step === "error" && (
              <motion.div
                key="error"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-8 space-y-5"
              >
                <AlertCircle className="w-14 h-14 text-[#6B0F1A] mx-auto" />
                <div>
                  <h3 className="font-serif text-2xl text-[#F6F1EB] mb-2">Payment Issue</h3>
                  <p className="text-[#F6F1EB]/60 text-sm">{errorMsg}</p>
                </div>
                <div className="flex flex-col gap-3 pt-2">
                  <button
                    onClick={() => setStep("payment")}
                    data-testid="button-checkout-retry"
                    className="px-8 py-3 bg-[#C9A24D] text-[#0E0E0E] text-sm uppercase tracking-widest font-bold hover:bg-[#b8913c] transition-colors"
                  >
                    Try Again
                  </button>
                  <button
                    onClick={handleClose}
                    className="text-xs text-[#F6F1EB]/40 hover:text-[#F6F1EB]/70 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}
