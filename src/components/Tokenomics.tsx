import { CONFIG } from "../config";
import { Shield, Flame, Coins, Heart } from "lucide-react";
import { motion } from "motion/react";

export default function Tokenomics() {
  const stats = [
    {
      icon: <Coins className="h-6 w-6 text-white" />,
      title: "1,000,000,000",
      label: "Total Token Supply",
      desc: "Exactly 1 Billion $MURAD tokens minted on Solana. No inflation, no secondary mints.",
    },
    {
      icon: <Shield className="h-6 w-6 text-[#D4AF37]" />,
      title: "0% Buy / 0% Sell Taxes",
      label: "Zero Taxes",
      desc: "Pure decentralized token. No hidden transfer fees, no marketing wallet allocations. 100% clean.",
    },
    {
      icon: <Flame className="h-6 w-6 text-[#D4AF37]" />,
      title: "Burned Liquidity",
      label: "Liquidity Status",
      desc: "The initial liquidity pool is permanently burned. Unruggable, immortal contract configuration.",
    },
    {
      icon: <Heart className="h-6 w-6 text-[#D4AF37]" />,
      title: "Mint Authority Revoked",
      label: "Ownership Status",
      desc: "Contract ownership is fully renounced and mint capabilities are disabled forever.",
    },
  ];

  return (
    <section id="tokenomics" className="py-20 md:py-32 relative overflow-hidden bg-gradient-to-b from-white to-[#FAF9F5]">
      {/* Decorative grids */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.03),transparent_70%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono text-[#D4AF37] tracking-[0.2em] uppercase mb-3 font-bold">MATRICES</h2>
          <h3 className="text-3xl sm:text-5xl font-serif font-bold italic text-zinc-900">
            White Bull Metrics
          </h3>
          <p className="mt-4 text-zinc-600 max-w-2xl mx-auto text-sm sm:text-base font-sans">
            Constructed with institutional financial purity. Built for maximum decentralization and long-term diamond-handing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-[#D4AF37]/50 hover:shadow-xl transition duration-300 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="inline-flex p-3 rounded-xl bg-black border border-[#D4AF37]/20 text-white mb-6">
                  {stat.icon}
                </div>
                <h4 className="text-xl sm:text-2xl font-serif font-bold italic text-zinc-900 mb-1">
                  {stat.title}
                </h4>
                <p className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase mb-4 font-bold">
                  {stat.label}
                </p>
                <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed font-sans">
                  {stat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic breakdown message */}
        <div className="mt-16 p-8 rounded-3xl bg-[#F5F5F0] border-2 border-dashed border-gray-300 text-center max-w-3xl mx-auto shadow-sm">
          <span className="text-3xl">🐂</span>
          <h4 className="text-lg font-serif font-bold italic text-zinc-900 mt-4 mb-2">
            The Golden Rule of the Supercycle
          </h4>
          <p className="text-xs text-zinc-600 max-w-xl mx-auto leading-relaxed font-sans">
            In traditional finance, bankers print capital to dilute your labor. In the $MURAD ecosystem, supply is fixed at 1 Billion, and only communities with extreme diamond conviction win. Welcome to the new paradigm.
          </p>
        </div>
      </div>
    </section>
  );
}
