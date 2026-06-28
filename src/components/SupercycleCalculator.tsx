import { useState } from "react";
import { TrendingUp, Award, Coins, Sparkles, Scale } from "lucide-react";
import { motion } from "motion/react";

export default function SupercycleCalculator() {
  const [holdingTokens, setHoldingTokens] = useState<number>(100000);
  const [targetMcap, setTargetMcap] = useState<number>(50000000); // 50M default

  const initialMcap = 50000; // 50k initial listing / pump.fun
  const totalSupply = 1000000000; // 1 billion tokens

  // Calculate simulated metrics
  const multiplier = targetMcap / initialMcap;
  const initialPrice = initialMcap / totalSupply;
  const targetPrice = targetMcap / totalSupply;
  const initialInvestment = holdingTokens * initialPrice;
  const futureValue = holdingTokens * targetPrice;
  const profit = futureValue - initialInvestment;

  // Conviction badges
  const getConvictionStatus = (mcap: number) => {
    if (mcap < 5000000) {
      return {
        title: "Paper-Handed Goldman Banker 💼",
        color: "text-rose-300 border-rose-900/30 bg-rose-950/10",
        desc: "You sell for a 2x and return to your 9-to-5 desk. Murad is disappointed.",
      };
    }
    if (mcap < 50000000) {
      return {
        title: "Memecoin Maxi Transition 📈",
        color: "text-amber-300 border-amber-900/30 bg-amber-950/10",
        desc: "You are learning to hold, but you still check the chart every 3 minutes. Keep training.",
      };
    }
    if (mcap < 250000000) {
      return {
        title: "Diamond Hoof Cultist 🐂💎",
        color: "text-emerald-300 border-emerald-900/30 bg-emerald-950/10",
        desc: "You have locked your tokens. You understand community > utility. Your hooves are pure white.",
      };
    }
    return {
      title: "PRINCETON CHAD SUPERCYCLE KING 👑💹",
      color: "text-[#D4AF37] border-[#D4AF37]/30 bg-[#D4AF37]/10 animate-pulse",
      desc: "Absolute legend status. You diamond-handed all the way to a billion. You prove Murad's prophecy live on stage.",
    };
  };

  const status = getConvictionStatus(targetMcap);

  return (
    <section id="calculator" className="py-20 md:py-32 relative overflow-hidden bg-gradient-to-b from-[#FAF9F5] to-white">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-[#D4AF37]/5 to-transparent blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono text-[#D4AF37] tracking-[0.2em] uppercase mb-3 font-bold">MATH SENSITIVITY</h2>
          <h3 className="text-3xl sm:text-5xl font-serif font-bold italic text-zinc-900">
            Supercycle Profit Simulator
          </h3>
          <p className="mt-4 text-zinc-600 max-w-2xl mx-auto text-sm sm:text-base font-sans">
            Murad Mahmudov says memecoins will run to billions. Calculate your simulated gains based on your conviction level.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Panel */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-white border border-gray-100 shadow-md flex flex-col justify-between">
            <div className="space-y-8">
              {/* Input: Holding Tokens */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-mono text-zinc-500 uppercase tracking-wider flex items-center gap-1.5 font-bold">
                    <Coins className="h-3.5 w-3.5 text-[#D4AF37]" />
                    Your $MURAD Holdings
                  </label>
                  <span className="text-sm font-mono text-zinc-900 font-bold">
                    {holdingTokens.toLocaleString()} tokens
                  </span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="5000000"
                  step="5000"
                  value={holdingTokens}
                  onChange={(e) => setHoldingTokens(Number(e.target.value))}
                  className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-black"
                />
                <div className="flex justify-between text-[10px] font-mono text-zinc-400">
                  <span>5,000</span>
                  <span>2.5M</span>
                  <span>5,000,000</span>
                </div>
              </div>

              {/* Input: Target Market Cap */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-mono text-zinc-500 uppercase tracking-wider flex items-center gap-1.5 font-bold">
                    <TrendingUp className="h-3.5 w-3.5 text-[#D4AF37]" />
                    Simulated Target Market Cap
                  </label>
                  <span className="text-sm font-mono text-[#D4AF37] font-bold">
                    ${(targetMcap / 1000000).toFixed(1)} Million
                  </span>
                </div>
                <input
                  type="range"
                  min="200000"
                  max="1000000000"
                  step="1000000"
                  value={targetMcap}
                  onChange={(e) => setTargetMcap(Number(e.target.value))}
                  className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
                />
                <div className="flex justify-between text-[10px] font-mono text-zinc-400">
                  <span>$200K</span>
                  <span>$500M</span>
                  <span>$1.0 Billion</span>
                </div>
              </div>
            </div>

            {/* Quick selectors */}
            <div className="pt-8 border-t border-gray-100 mt-8">
              <span className="text-[10px] font-mono text-zinc-400 uppercase block mb-3 font-bold">
                FAVORITE MURAD MILESTONES
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Solana Launch", mcap: 1000000 },
                  { label: "Meme Cult Expansion", mcap: 20000000 },
                  { label: "Major CEX Tier-1", mcap: 150000000 },
                  { label: "Murad Supercycle Peak", mcap: 1000000000 },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => setTargetMcap(item.mcap)}
                    className={`px-3 py-1.5 rounded-lg font-mono text-xs border transition duration-300 ${
                      targetMcap === item.mcap
                        ? "bg-black text-white border-black shadow-sm"
                        : "bg-[#F5F5F0] text-zinc-600 border-gray-200 hover:border-zinc-400"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Display */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-black border-2 border-[#D4AF37] flex flex-col justify-between shadow-2xl relative text-white">
            
            {/* Hologram aesthetic lines */}
            <div className="absolute top-0 bottom-0 left-0 right-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none rounded-3xl"></div>

            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-xs font-mono text-zinc-400">PROFIT PROJECTIONS</span>
                <span className="text-[#D4AF37] font-mono text-xs flex items-center gap-1 font-bold">
                  <Sparkles className="h-3 w-3 animate-spin" />
                  {multiplier.toFixed(0)}x Return
                </span>
              </div>

              {/* Simulated value */}
              <div className="space-y-1">
                <span className="text-xs font-mono text-zinc-400 block uppercase font-bold">Projected Value</span>
                <div className="text-3xl sm:text-5xl font-mono font-extrabold text-[#D4AF37] tracking-tight">
                  ${futureValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </div>
              </div>

              {/* Grid of details */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] font-mono text-zinc-400 block mb-1">Simulated Price</span>
                  <span className="text-sm font-mono text-white font-bold">
                    ${targetPrice.toFixed(4)}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] font-mono text-zinc-400 block mb-1">Total Profits</span>
                  <span className="text-sm font-mono text-emerald-400 font-bold">
                    +${profit.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>

            {/* Simulated conviction rating */}
            <div className={`mt-8 p-5 rounded-2xl border relative z-10 transition-colors duration-300 ${status.color}`}>
              <div className="flex items-center gap-2 mb-2">
                <Scale className="h-4 w-4" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider">Conviction Badge</span>
              </div>
              <h4 className="text-base sm:text-lg font-serif font-bold italic mb-1">
                {status.title}
              </h4>
              <p className="text-xs opacity-85 leading-relaxed font-sans">
                {status.desc}
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
