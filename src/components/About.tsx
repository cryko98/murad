import { CONFIG } from "../config";
import { Award, Zap, Shield, Users, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const qualities = [
    {
      icon: <Award className="h-6 w-6 text-amber-400" />,
      title: "Princeton Chad",
      desc: "Top tier pedigree. Sharp mind translating complex financial structures to absolute meme excellence.",
    },
    {
      icon: <Zap className="h-6 w-6 text-amber-300" />,
      title: "Goldman Alum",
      desc: "Ex-Goldman Sachs, escaped the traditional matrix to lead the decentralized memetic evolution.",
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-emerald-400" />,
      title: "Supercycle Prophet",
      desc: "Coined the Memecoin Supercycle theory. The undisputed pioneer who mapped out the ultimate market shift.",
    },
    {
      icon: <Users className="h-6 w-6 text-sky-400" />,
      title: "Community Cult Leader",
      desc: "Proven over and over that strong community and diamond hands outlast and outperform mock utility.",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden bg-white">
      {/* Background patterns */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full opacity-[0.03] bg-[radial-gradient(#D4AF37_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono text-[#D4AF37] tracking-[0.2em] uppercase mb-3 font-bold">THE PROPHECY</h2>
          <h3 className="text-3xl sm:text-5xl font-serif font-bold italic text-zinc-900">
            The Legend of the White Bull
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Customized Dossier (The User's Provided Copy) */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative p-8 rounded-3xl bg-white border border-gray-100 shadow-xl overflow-hidden"
            >
              {/* Gold metallic background highlights */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#D4AF37]/5 to-transparent rounded-full pointer-events-none"></div>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl">🐂</span>
                <h4 className="text-2xl sm:text-3xl font-serif font-bold italic text-zinc-900">
                  Murad the White Bull
                </h4>
                <span className="text-3xl">💹</span>
              </div>

              <div className="space-y-6 text-zinc-700 font-sans leading-relaxed text-base sm:text-lg">
                <p className="border-l-4 border-[#D4AF37] pl-4 py-1 italic font-semibold text-zinc-800">
                  "Murad Mahmudov — Princeton chad, ex-Goldman Sachs, former Bitcoin maxi who flipped the script and sparked the <span className="text-[#D4AF37]">Memecoin Supercycle</span>."
                </p>

                <p className="text-sm sm:text-base text-zinc-600">
                  The <a href={CONFIG.twitterUrl} target="_blank" rel="noreferrer" className="text-[#D4AF37] font-bold hover:underline">@MustStopMurad</a> legend. Diamond-handed cult leader who proved community &gt; utility. Now his own memecoin is here to run the meta.
                </p>

                <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-2 sm:items-center justify-between">
                  <span className="font-mono text-xs text-zinc-400 font-bold">STATUS: ACCUMULATING</span>
                  <span className="font-serif italic font-bold text-zinc-900 text-sm tracking-wide">
                    Gm frens. Time to ape the White Bull.
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Subtitle list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {qualities.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="p-5 rounded-2xl bg-[#F5F5F0] border border-gray-200 hover:border-[#D4AF37]/40 transition duration-300"
                >
                  <div className="mb-3 p-2 w-fit bg-white rounded-lg border border-gray-100 shadow-sm">{item.icon}</div>
                  <h5 className="font-serif font-bold italic text-zinc-900 mb-1">{item.title}</h5>
                  <p className="text-xs text-zinc-500 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Dashboard/Philosophy metrics */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-3xl bg-black text-white shadow-2xl relative overflow-hidden"
            >
              {/* Absolute glass logo watermark */}
              <div className="absolute -bottom-10 -right-10 opacity-10 pointer-events-none">
                <img src={CONFIG.logoUrl} alt="Watermark" className="h-64 w-64 rounded-full" referrerPolicy="no-referrer" />
              </div>

              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                <span className="font-mono text-xs text-zinc-400">SUPERCYCLE DIALS</span>
                <span className="text-[#D4AF37] font-mono text-xs font-bold animate-pulse">LIVE TRACKING</span>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-2">
                    <span className="text-zinc-400">MEME VIBE CONVICTION</span>
                    <span className="text-white font-bold">100%</span>
                  </div>
                  <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-white/5">
                    <div className="bg-gradient-to-r from-zinc-600 via-[#D4AF37] to-amber-400 h-full w-[100%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-2">
                    <span className="text-zinc-400">DIAMOND HAND RATIO</span>
                    <span className="text-white font-bold">99.8%</span>
                  </div>
                  <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-white/5">
                    <div className="bg-gradient-to-r from-zinc-600 via-white to-emerald-400 h-full w-[99.8%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-2">
                    <span className="text-zinc-400">GOLDMAN TO BULL MARKET SHIFT</span>
                    <span className="text-white font-bold">COMPLETE</span>
                  </div>
                  <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-white/5">
                    <div className="bg-gradient-to-r from-zinc-600 via-[#D4AF37] to-amber-500 h-full w-[100%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-2">
                    <span className="text-zinc-400">COMMUNITY POWER INDEX</span>
                    <span className="text-white font-bold">OVER 9000</span>
                  </div>
                  <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-white/5">
                    <div className="bg-gradient-to-r from-zinc-600 via-white to-[#D4AF37] h-full w-[100%] animate-pulse"></div>
                  </div>
                </div>
              </div>

              {/* Murad Quote Slide */}
              <div className="mt-8 p-5 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest block mb-2 font-bold">
                  SUPERCYCLE WISDOM
                </span>
                <p className="text-sm font-serif text-zinc-300 italic">
                  "The retail has realized utility tokens are a meme, so they decided to skip the utility and ape the pure memes. Community is the only utility."
                </p>
                <span className="text-[11px] font-mono text-[#D4AF37] block mt-3 text-right font-bold">
                  — @MustStopMurad
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
