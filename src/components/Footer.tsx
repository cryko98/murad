import { CONFIG } from "../config";
import { Send, Twitter, Flame, ShieldAlert } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAF9F6] border-t border-gray-200 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-gray-200">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={CONFIG.logoUrl}
                alt="The White Bull"
                className="h-10 w-10 rounded-full border-2 border-[#D4AF37] object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="font-serif font-bold italic text-zinc-900 text-xl tracking-wide">
                THE WHITE BULL
              </span>
            </div>
            <p className="text-sm text-zinc-600 max-w-sm leading-relaxed font-sans">
              The supreme Solana memecoin ecosystem built on community, diamond-hand conviction, and the legendary Memecoin Supercycle theory.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={CONFIG.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 rounded-full bg-white hover:bg-zinc-50 hover:text-[#D4AF37] border border-gray-200 hover:border-[#D4AF37]/40 flex items-center justify-center text-zinc-700 transition duration-300 shadow-sm"
                title="Telegram Link"
              >
                <Send className="h-4 w-4 fill-current" />
              </a>
              <a
                href={CONFIG.twitterUrl}
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 rounded-full bg-white hover:bg-zinc-50 hover:text-[#D4AF37] border border-gray-200 hover:border-[#D4AF37]/40 flex items-center justify-center text-zinc-700 transition duration-300 shadow-sm"
                title="Twitter Link"
              >
                <Twitter className="h-4 w-4 fill-current" />
              </a>
              <a
                href={CONFIG.pumpFunUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 h-10 rounded-full bg-black hover:bg-[#D4AF37] hover:text-white border border-zinc-900 hover:border-[#D4AF37]/30 flex items-center justify-center text-xs font-mono font-bold text-white transition duration-300 gap-1.5 shadow-sm"
                title="Pump.fun Page"
              >
                <Flame className="h-4 w-4 text-[#D4AF37] fill-[#D4AF37]" />
                pump.fun
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest font-bold">
              NAVIGATION
            </h4>
            <ul className="space-y-2.5 text-sm font-sans font-semibold">
              <li>
                <a href="#about" className="text-zinc-600 hover:text-[#D4AF37] transition">
                  The White Bull Story
                </a>
              </li>
              <li>
                <a href="#how-to-buy" className="text-zinc-600 hover:text-[#D4AF37] transition">
                  How to Buy on pump.fun
                </a>
              </li>
              <li>
                <a href="#calculator" className="text-zinc-600 hover:text-[#D4AF37] transition">
                  Supercycle Simulator
                </a>
              </li>
              <li>
                <a href="#tokenomics" className="text-zinc-600 hover:text-[#D4AF37] transition">
                  Cult Metrics
                </a>
              </li>
            </ul>
          </div>

          {/* Disclaimer column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2 text-zinc-800">
              <ShieldAlert className="h-4 w-4 text-[#D4AF37]" />
              <h4 className="text-xs font-mono uppercase tracking-widest font-bold text-zinc-800">
                RISK WARNING
              </h4>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed font-sans">
              $MURAD is a memecoin with absolutely no intrinsic value or expectation of financial return. The coin is purely for entertainment and community purposes. Cryptocurrencies are highly speculative, and market fluctuations are extreme. Always do your own research, manage your risk carefully, and remember that community is the supreme force.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-xs font-mono text-zinc-500">
            &copy; {currentYear} The White Bull. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs font-mono text-zinc-500">
            <span>Powered by Solana Blockchain</span>
            <span>•</span>
            <span className="text-zinc-600 hover:text-[#D4AF37] transition cursor-pointer font-bold">
              {CONFIG.ticker} Cult Core
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
