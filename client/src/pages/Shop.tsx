import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { FancyButton } from "@/components/FancyButton";
import { useState } from "react";
import { CheckoutModal, CheckoutProduct } from "@/components/CheckoutModal";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";

import hoodieCreamFront from "@assets/99AB4F80-7D0A-4CCE-9ECE-4C271D6C4BEA_1767910525812.png";
import hoodieCreamBack from "@assets/A6A4BBBD-7831-425C-9B07-F8A21F66F5FC_1767910525813.png";
import hoodieBlackFront from "@assets/394D7934-E712-4729-B1FA-B8C9C1D20EF6_1767910525813.png";
import hoodieBlackBack from "@assets/F06A2444-8B37-4B30-A7F3-728D67CFE5DC_1767910525814.png";
import cardImage from "@assets/IMG_9304_1775996464641.jpeg";

const products = [
  {
    id: 1,
    productId: "sovereign-hoodie",
    name: "The Sovereign Hoodie",
    subtitle: "Champagne Edition",
    price: 128,
    description: "Premium heavyweight cotton blend. Designed for the woman who moves through the world with intention.",
    frontImage: hoodieCreamFront,
    backImage: hoodieCreamBack,
    features: ["100% Premium Cotton", "Oversized Fit", "Gold Embroidered Logo", "Signature Back Print"]
  },
  {
    id: 2,
    productId: "obsidian-hoodie",
    name: "The Obsidian Hoodie",
    subtitle: "Midnight Edition",
    price: 128,
    description: "Bold. Unapologetic. For nights that turn into stories and mornings that feel like new beginnings.",
    frontImage: hoodieBlackFront,
    backImage: hoodieBlackBack,
    features: ["100% Premium Cotton", "Oversized Fit", "Gold Embroidered Logo", "Crimson Back Print"]
  }
];

export default function Shop() {
  const [activeProduct, setActiveProduct] = useState<number | null>(null);
  const [checkout, setCheckout] = useState<{ open: boolean; product: CheckoutProduct }>({
    open: false,
    product: { productId: "", name: "", price: 0, type: "digital" },
  });

  const { addItem, openCart } = useCart();
  const { toast } = useToast();

  const openCheckout = (product: CheckoutProduct) => {
    setCheckout({ open: true, product });
  };

  const closeCheckout = () => {
    setCheckout((prev) => ({ ...prev, open: false }));
  };

  const handleAddToCart = (product: typeof products[0]) => {
    addItem({
      productId: product.productId,
      name: product.name,
      price: product.price,
      type: "physical",
    });
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
    openCart();
  };

  return (
    <div className="min-h-screen bg-[#0E0E0E] pt-24 md:pt-32 pb-12 md:pb-20 relative">
      <AnimatedBackground />
      <div className="container max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="text-[#C9A24D] uppercase tracking-widest text-xs md:text-sm mb-3 md:mb-4 block">The Collection</span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl mb-3 md:mb-4">Epix Era Essentials</h1>
          <p className="text-[#F6F1EB]/60 max-w-xl mx-auto text-sm md:text-base">Curated pieces for women who design their lives with intention.</p>
        </motion.div>

        {/* Digital product */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#050505] border border-white/5 p-6 sm:p-8 md:p-12 mb-12 md:mb-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <div className="inline-block bg-[#C9A24D] text-[#0E0E0E] text-xs font-bold px-4 py-2 uppercase tracking-widest mb-5 md:mb-6">
                Digital Product
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl mb-3 md:mb-4">The Epix Era Transform</h2>
              <p className="text-[#C9A24D] text-xl md:text-2xl font-light mb-5 md:mb-6">$97.00</p>
              <p className="text-[#F6F1EB]/70 mb-6 md:mb-8 leading-relaxed text-sm md:text-base">
                A comprehensive digital guide and workbook designed to help you deconstruct your current obligations and reconstruct a life of purpose, luxury, and alignment.
              </p>
              <ul className="space-y-2 md:space-y-3 mb-6 md:mb-8">
                {[
                  "30-Day Digital Workbook",
                  "Audio Guidance Modules",
                  "The 'Saying No' Template Library",
                  "Vision Casting Framework"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#F6F1EB]/80 text-sm md:text-base">
                    <Check className="w-4 h-4 text-[#C9A24D] shrink-0" /> {item}
                  </li>
                ))}
              </ul>
              <FancyButton
                variant="gold"
                showArrow
                onClick={() => openCheckout({ productId: "epix-era-transform", name: "The Epix Era Transform", price: 97, type: "digital" })}
                data-testid="button-purchase-transform"
              >
                Purchase Now
              </FancyButton>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-sm md:max-w-md overflow-hidden border border-white/10 bg-white/5">
                <img
                  src={cardImage}
                  alt="Epix Era card artwork"
                  loading="eager"
                  decoding="auto"
                  fetchPriority="high"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Hoodie products */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-[#050505] border border-white/5 overflow-hidden group"
            >
              <div
                className="relative aspect-square overflow-hidden cursor-pointer"
                onMouseEnter={() => setActiveProduct(product.id)}
                onMouseLeave={() => setActiveProduct(null)}
                onClick={() => setActiveProduct(activeProduct === product.id ? null : product.id)}
              >
                <motion.img
                  src={product.frontImage}
                  alt={`${product.name} Front`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                  animate={{ opacity: activeProduct === product.id ? 0 : 1 }}
                  transition={{ duration: 0.5 }}
                />
                <motion.img
                  src={product.backImage}
                  alt={`${product.name} Back`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                  animate={{ opacity: activeProduct === product.id ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute bottom-3 left-3 text-xs text-[#F6F1EB]/40 uppercase tracking-widest">
                  <span className="hidden md:inline">Hover</span>
                  <span className="md:hidden">Tap</span>
                  {" "}to see back
                </div>
              </div>

              <div className="p-5 md:p-8">
                <span className="text-[#C9A24D] text-xs md:text-sm uppercase tracking-widest">{product.subtitle}</span>
                <h3 className="font-serif text-xl md:text-2xl mt-2 mb-2">{product.name}</h3>
                <p className="text-[#C9A24D] text-lg md:text-xl font-light mb-3 md:mb-4">${product.price}.00</p>
                <p className="text-[#F6F1EB]/60 text-sm leading-relaxed mb-5 md:mb-6">{product.description}</p>

                <ul className="space-y-2 mb-6 md:mb-8">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-[#F6F1EB]/70 text-sm">
                      <Check className="w-3 h-3 text-[#C9A24D] shrink-0" /> {feature}
                    </li>
                  ))}
                </ul>

                <FancyButton
                  variant="primary"
                  onClick={() => handleAddToCart(product)}
                  className="w-full"
                  data-testid={`button-buy-${product.id}`}
                >
                  Add to Cart
                </FancyButton>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <CheckoutModal
        open={checkout.open}
        onClose={closeCheckout}
        product={checkout.product}
      />
    </div>
  );
}
