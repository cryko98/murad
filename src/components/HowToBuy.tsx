import { useState } from "react";
import { CONFIG } from "../config";
import { Download, Wallet, ArrowRightLeft, Search, Copy, Check, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

export default function HowToBuy() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CONFIG.contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const steps = [
    {
      num: "01",
      icon: <Wallet className="h-6 w-6 text-white" />,
      title: "Create Solana Wallet",
      desc: "Download Phantom, Solflare or your preferred Solana wallet extension from the app store or as a browser extension for free.",
    },
    {
      num: "02",
      icon: <Download className="h-6 w-6 text-[#D4AF37]" />,
      title: "Deposit Solana (SOL)",
      desc: "Purchase SOL inside your wallet, or buy on an exchange (Coinbase, Binance, etc.) and transfer it directly to your Solana wallet address.",
    },
    {
      num: "03",
      icon: <Search className="h-6 w-6 text-[#D4AF37]" />,
      title: "Connect to Pump.fun",
      desc: "Go to pump.fun, click 'Connect Wallet', and connect your extension. Make sure you are on the official pump.fun domain.",
    },
    {
      num: "04",
      icon: <ArrowRightLeft className="h-6 w-6 text-[#D4AF37]" />,
      title: "Swap SOL for $MURAD",
      desc: "Search for $MURAD or paste our official Contract Address below. Select how much SOL you want to trade, click buy, and hold with diamond hooves!",
    },
  ];

  return (
    <section id="how-to-buy" className="py-20 md:py-32 relative overflow-hidden bg-gradient-to-b from-white to-[#FAF9F5]">
      {/* Decorative vertical divider line */}
      <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-gray-100 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono text-[#D4AF37] tracking-[0.2em] uppercase mb-3 font-bold">CONVICTION GUIDE</h2>
          <h3 className="text-3xl sm:text-5xl font-serif font-bold italic text-zinc-900">
            How to Ape on Pump.fun
          </h3>
          <p className="mt-4 text-zinc-600 max-w-2xl mx-auto text-sm sm:text-base font-sans">
            No utility, no false promises. Just standard, pure, decentralized Solana memecoin power.
            Follow these simple steps to join the White Bull Supercycle.
          </p>
        </div>

        {/* Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-6 rounded-2xl bg-white border border-gray-100 hover:border-[#D4AF37]/50 shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              {/* Gold border top hover element */}
              <div className="absolute top-0 left-0 w-full h-1 bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center rounded-t-2xl"></div>

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-xl bg-black border border-[#D4AF37]/20 text-white shadow-sm">
                    {step.icon}
                  </div>
                  <span className="font-mono text-4xl font-extrabold text-[#D4AF37]/10 group-hover:text-[#D4AF37]/30 transition duration-300">
                    {step.num}
                  </span>
                </div>

                <h4 className="text-lg font-serif font-bold italic text-zinc-900 mb-3 group-hover:text-[#D4AF37] transition-colors">
                  {step.title}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-sans mb-4">
                  {step.desc}
                </p>
              </div>

              {index === 3 && (
                <div className="pt-2 border-t border-gray-100 mt-auto">
                  <span className="text-[10px] font-mono text-[#D4AF37] tracking-wider font-bold">
                    FAST SWAP READY
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Interactive CA Panel inside How to Buy (Black and Gold Immersive Theme) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto rounded-3xl bg-black border-2 border-[#D4AF37] p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-2xl"
        >
          {/* Subtle logo background */}
          <div className="absolute -left-16 bottom-[-50px] opacity-[0.05] pointer-events-none">
            <img src={CONFIG.logoUrl} alt="Watermark" className="h-48 w-48 rounded-full" referrerPolicy="no-referrer" />
          </div>

          <div className="space-y-2 text-center md:text-left z-10">
            <h4 className="text-lg font-serif font-bold italic text-white flex items-center gap-2 justify-center md:justify-start">
              <span className="text-[#D4AF37]">Ready to join</span> Murad's meta?
            </h4>
            <p className="text-xs text-zinc-400 max-w-md font-sans">
              Copy this official contract address and paste it directly into pump.fun to execute your purchase securely.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto z-10">
            <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 w-full sm:w-80 justify-between">
              <code className="font-mono text-xs text-[#D4AF37] font-bold truncate max-w-[200px] sm:max-w-none select-all">
                {CONFIG.contractAddress}
              </code>
              <button
                onClick={handleCopy}
                className="text-zinc-400 hover:text-white transition p-1"
                title="Copy Address"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>

            <a
              href={CONFIG.pumpFunUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3.5 bg-[#D4AF37] hover:bg-[#bfa232] text-black font-sans font-bold text-sm rounded-xl hover:scale-105 transition-all duration-300 w-full sm:w-auto text-center justify-center whitespace-nowrap shadow-lg shadow-[#D4AF37]/10"
            >
              Open Pump.fun
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
