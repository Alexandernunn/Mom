import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { CartProvider } from "@/context/CartContext";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";

// Pages
import Home from "@/pages/Home";
import About from "@/pages/About";
import Coaching from "@/pages/Coaching";
import Experiences from "@/pages/Experiences";
import Shop from "@/pages/Shop";
import NotFound from "@/pages/not-found";

// PayPal client ID drives sandbox vs live automatically — no extra env vars needed.
// Sandbox client IDs connect to PayPal's sandbox; live client IDs connect to production.
const PAYPAL_CLIENT_ID = import.meta.env.VITE_PAYPAL_CLIENT_ID as string | undefined;

function ScrollToTop() {
  const [pathname] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Router() {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Switch location={location}>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/coaching" component={Coaching} />
          <Route path="/experiences" component={Experiences} />
          <Route path="/shop" component={Shop} />
          <Route component={NotFound} />
        </Switch>
      </motion.div>
    </AnimatePresence>
  );
}

function AppContent() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <TooltipProvider>
          <div className="min-h-screen bg-[#0E0E0E] text-[#F6F1EB] selection:bg-[#C9A24D] selection:text-[#0E0E0E] flex flex-col">
            <Navigation />
            <ScrollToTop />
            <main className="flex-grow">
              <Router />
            </main>
            <Footer />
          </div>
          <CartDrawer />
          <Toaster />
        </TooltipProvider>
      </CartProvider>
    </QueryClientProvider>
  );
}

function App() {
  if (!PAYPAL_CLIENT_ID) {
    // PayPal checkout unavailable until VITE_PAYPAL_CLIENT_ID is set
    return <AppContent />;
  }

  return (
    <PayPalScriptProvider options={{ clientId: PAYPAL_CLIENT_ID, currency: "USD" }}>
      <AppContent />
    </PayPalScriptProvider>
  );
}

export default App;
