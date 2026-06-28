import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import HowToBuy from "./components/HowToBuy";
import SupercycleCalculator from "./components/SupercycleCalculator";
import Tokenomics from "./components/Tokenomics";
import Footer from "./components/Footer";
import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#030712] text-zinc-100 flex flex-col selection:bg-white selection:text-black">
      {/* Navigation Header */}
      <Header />

      {/* Main Sections with smooth fade entrances */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* About Murad White Bull Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <About />
        </motion.div>

        {/* How to Buy on pump.fun */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <HowToBuy />
        </motion.div>

        {/* Supercycle Profit Simulator Calculator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <SupercycleCalculator />
        </motion.div>

        {/* Tokenomics Metrics */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <Tokenomics />
        </motion.div>
      </main>

      {/* Footer Disclaimer & Socials */}
      <Footer />
    </div>
  );
}

