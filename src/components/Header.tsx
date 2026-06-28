import { useState, useEffect } from "react";
import { CONFIG } from "../config";
import { Menu, X, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "About", href: "#about" },
    { name: "How to Buy", href: "#how-to-buy" },
    { name: "Calculator", href: "#calculator" },
    { name: "Tokenomics", href: "#tokenomics" },
  ];

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md border-b border-gray-100 py-3 shadow-sm"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo and Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute -inset-1 bg-amber-400/20 rounded-full blur-sm group-hover:bg-amber-400/40 transition duration-300"></div>
              <img
                src={CONFIG.logoUrl}
                alt="The White Bull Logo"
                className="relative h-11 w-11 rounded-full object-cover border-2 border-[#D4AF37] group-hover:scale-105 transition duration-300"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold italic tracking-tight text-zinc-900 text-xl leading-tight group-hover:text-[#D4AF37] transition-colors">
                THE WHITE BULL
              </span>
              <span className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase">
                {CONFIG.ticker}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="font-sans font-semibold text-sm text-zinc-600 hover:text-[#D4AF37] transition-colors tracking-wide relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:height-[2px] after:bg-[#D4AF37] after:transition-all hover:after:w-full"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={CONFIG.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full border border-zinc-200 hover:border-[#D4AF37] text-xs font-mono font-bold text-zinc-700 hover:text-[#D4AF37] transition duration-300"
            >
              TG Cult
            </a>
            <a
              href={CONFIG.pumpFunUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-black text-white hover:bg-[#D4AF37] hover:scale-105 active:scale-95 text-xs font-sans font-bold transition duration-300 shadow-sm"
            >
              Buy on Pump.fun
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-800 hover:text-amber-600 p-1"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden shadow-lg"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-semibold text-zinc-700 hover:text-[#D4AF37] hover:bg-zinc-50 transition"
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <a
                  href={CONFIG.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-zinc-200 hover:bg-zinc-50 font-mono text-sm text-zinc-700"
                >
                  Join Telegram Cult
                </a>
                <a
                  href={CONFIG.pumpFunUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-black text-white font-sans font-bold text-sm hover:bg-[#D4AF37]"
                >
                  Buy on Pump.fun
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
