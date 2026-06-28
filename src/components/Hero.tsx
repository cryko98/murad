import { useState } from "react";
import { CONFIG } from "../config";
import { Copy, Check, Send, ArrowRight, Twitter, Flame } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CONFIG.contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#FAF9F6] via-white to-[#F5F5F0]">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"></div>
      
      {/* Gold Aura Ambient Glow */}
      <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, #F0EAD6 0%, transparent 70%)" }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        
        {/* Spark/Status pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-mono text-zinc-600 mb-8 shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]"></span>
          </span>
          THE MEMECOIN SUPERCYCLE IS HERE
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-8xl font-serif font-bold italic tracking-tight text-[#1A1A1A] mb-3"
        >
          THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#B89420]">WHITE</span> BULL
        </motion.h1>

        {/* Subtitle / Ticker */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-2xl font-mono text-[#D4AF37] font-bold mb-8 tracking-widest"
        >
          {CONFIG.ticker} — COMMUNITY &gt; UTILITY
        </motion.p>

        {/* Centered Image with Telegram Custom Overlay */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative max-w-lg w-full aspect-square rounded-3xl overflow-hidden border-4 border-white shadow-2xl mb-10 group"
        >
          {/* Subtle Ambient border glow */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
          
          <img
            src={CONFIG.logoUrl}
            alt="The White Bull Logo"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            referrerPolicy="no-referrer"
          />

          {/* User Requested: Telegram Logo ON the image */}
          <div className="absolute top-4 right-4 z-20">
            <motion.a
              href={CONFIG.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="relative flex items-center justify-center h-12 w-12 rounded-full bg-black text-white shadow-lg hover:scale-110 active:scale-95 transition-all duration-300 group/tg"
              whileHover={{ scale: 1.15 }}
              title="Join Our Telegram"
            >
              {/* Pulse rings */}
              <span className="absolute -inset-1.5 rounded-full bg-black/20 animate-ping pointer-events-none"></span>
              <span className="absolute -inset-3 rounded-full bg-black/10 animate-pulse pointer-events-none"></span>
              
              <Send className="h-5 w-5 fill-[#D4AF37] text-[#D4AF37] relative z-10" />
              
              {/* Tooltip */}
              <span className="absolute right-14 bg-black text-[#D4AF37] text-xs font-mono py-1.5 px-3 rounded-md shadow-lg opacity-0 group-hover/tg:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                Join Cult Telegram
              </span>
            </motion.a>
          </div>

          {/* Floating Sticker: "GM FRENS" */}
          <div className="absolute bottom-4 left-4 z-20 bg-black/80 backdrop-blur-sm border border-white/10 px-3.5 py-2 rounded-xl">
            <span className="text-xs font-mono font-bold text-white tracking-wider flex items-center gap-1.5">
              <Flame className="h-3.5 w-3.5 text-[#D4AF37] fill-[#D4AF37]" />
              MURAD CHAD META
            </span>
          </div>
        </motion.div>

        {/* Contract Address Copy Widget with Cream and dashed borders */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full max-w-md bg-[#F5F5F0] border-2 border-dashed border-gray-300 rounded-3xl p-5 mb-8 shadow-sm"
        >
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest text-center">
              Solana Contract Address
            </span>
            <div className="flex items-center justify-between gap-3 bg-white border border-gray-200 p-3 rounded-xl shadow-inner">
              <code className="font-mono text-xs sm:text-sm text-zinc-800 font-bold select-all truncate">
                {CONFIG.contractAddress}
              </code>
              <button
                onClick={handleCopy}
                className="flex items-center justify-center p-2 rounded-lg bg-gray-50 hover:bg-zinc-100 text-[#D4AF37] transition border border-gray-100"
                title="Copy Address"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600 font-bold" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center"
        >
          <a
            href={CONFIG.pumpFunUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-black text-white hover:bg-zinc-800 font-sans font-bold text-base rounded-full transition-all duration-300 shadow-lg hover:scale-105"
          >
            Ape on pump.fun
            <ArrowRight className="h-5 w-5 text-[#D4AF37]" />
          </a>
          
          <a
            href={CONFIG.telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-[#D4AF37] text-white hover:bg-[#bfa232] font-sans font-bold text-base rounded-full transition-all duration-300 shadow-lg hover:scale-105"
          >
            <Send className="h-5 w-5 fill-white" />
            Join Telegram
          </a>

          <a
            href={CONFIG.twitterUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-zinc-200 hover:border-[#D4AF37] text-zinc-800 font-sans font-bold text-base rounded-full transition-all duration-300 hover:scale-105"
          >
            <Twitter className="h-5 w-5 fill-zinc-800 text-zinc-800" />
            Follow @MustStopMurad
          </a>
        </motion.div>

      </div>

      {/* Ticker bar at the bottom with light cream theme and gold divider */}
      <div className="absolute bottom-0 left-0 w-full bg-[#F5F5F0] border-y border-gray-200 py-3.5 overflow-hidden select-none pointer-events-none">
        <div className="flex whitespace-nowrap animate-[marquee_20s_linear_infinite] gap-10">
          {Array(8)
            .fill(null)
            .map((_, i) => (
              <span key={i} className="text-xs font-mono font-bold text-zinc-500 tracking-widest flex items-center gap-2">
                THE WHITE BULL <span className="text-[#D4AF37]">{CONFIG.ticker}</span>
                <span className="text-emerald-600 font-extrabold">▲ +10,000%</span>
                <span className="text-gray-300">•</span>
                <span>COMMUNITY OVER UTILITY</span>
                <span className="text-gray-300">•</span>
                <span className="text-zinc-800">SUPERCYCLE IS INEVITABLE</span>
                <span className="text-gray-300">•</span>
              </span>
            ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
