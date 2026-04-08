"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, TrendingUp, Building, ArrowRight, ShieldCheck, PieChart, ChevronRight, Calculator, IndianRupee } from "lucide-react";

export default function Home() {
  const [ticketSize, setTicketSize] = useState<number>(1); // In Crores
  const PROJECT_COST = 74.35;
  const TOTAL_PROFIT = 52.0;

  // Calculate profit share based on ticket size relative to total project cost
  const profitShare = (ticketSize / PROJECT_COST) * TOTAL_PROFIT;
  const totalReturn = ticketSize + profitShare;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  const floatingAnimation = {
    hidden: { opacity: 0, y: 50 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: "spring", 
        stiffness: 100, 
        damping: 15 
      } 
    },
    hover: {
      y: -10,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-50 selection:bg-brand-500/30 overflow-hidden relative font-sans">
      {/* Background Gradients */}
      <div className="absolute top-0 inset-x-0 h-screen overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-brand-900/20 blur-[120px]" />
        <div className="absolute top-[20%] -right-[20%] w-[60%] h-[60%] rounded-full bg-brand-800/10 blur-[150px]" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-neutral-950/70 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
              <Building className="w-5 h-5 text-neutral-950" />
            </div>
            <span className="font-bold text-xl tracking-tight">Mysore<span className="text-brand-400">Prime</span></span>
          </div>
          <div className="flex gap-4">
            <button className="px-5 py-2.5 text-sm font-medium hover:text-brand-300 transition-colors hidden md:block">
              Project Details
            </button>
            <button className="px-5 py-2.5 text-sm font-medium hover:text-brand-300 transition-colors hidden md:block">
              Financials
            </button>
            <button className="px-6 py-2.5 text-sm font-medium bg-white text-neutral-950 rounded-full hover:bg-neutral-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              Invest Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-neutral-300 mb-8 backdrop-blur-md shadow-inner"
            >
              <div className="flex items-center justify-center w-4 h-4">
                <span className="absolute w-2 h-2 rounded-full bg-brand-400 animate-ping opacity-75" />
                <span className="relative w-2 h-2 rounded-full bg-brand-500" />
              </div>
              Phase 1 Funding Open — Securing Mysore's Future
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 leading-[1.1]">
              The Ultimate <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-100 to-brand-500">
                Land Asset Play
              </span>
            </h1>

            <p className="text-lg md:text-2xl text-neutral-400 mb-12 leading-relaxed max-w-2xl font-light">
              14.5 Acres of prime real estate in Chowdahalli Village, Mysuru. A highly structured and secure opportunity targeting a ~70% profit margin with clear pre-launch revenue models.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="#financials" className="px-8 py-4 bg-brand-500 text-neutral-950 font-semibold rounded-full hover:bg-brand-400 hover:shadow-[0_0_30px_rgba(20,184,166,0.3)] transition-all flex items-center gap-2 group text-lg">
                View Financials
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#map" className="px-8 py-4 bg-white/5 border border-white/10 font-semibold rounded-full hover:bg-white/10 transition-all text-lg backdrop-blur-sm flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Explore Location
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Metrics Dashboard */}
      <section className="py-16 px-6 relative z-10 border-y border-white/5 bg-neutral-950/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
          >
            {[
              { label: "Profit Margin", value: "~70%", icon: TrendingUp },
              { label: "Total Area", value: "14.5 Ac", icon: MapPin },
              { label: "Project Cost", value: "₹74.35Cr", icon: PieChart },
              { label: "Expected Revenue", value: "₹126.3Cr", icon: ShieldCheck },
            ].map((stat, i) => (
              <motion.div key={i} variants={floatingAnimation} whileHover="hover" className="flex flex-col gap-3 relative group cursor-pointer">
                <div className="absolute inset-0 bg-brand-500/0 group-hover:bg-brand-500/5 rounded-2xl transition-colors -m-4 p-4" />
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_20px_rgba(20,184,166,0.2)] transition-shadow">
                  <stat.icon className="w-6 h-6 text-brand-400" />
                </div>
                <div className="text-4xl md:text-5xl font-bold tracking-tight text-white">{stat.value}</div>
                <div className="text-sm md:text-base text-neutral-500 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Core Financial Data */}
      <section id="financials" className="py-32 px-6 relative z-10 bg-neutral-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Financial Blueprint</h2>
            <p className="text-neutral-400 text-xl font-light leading-relaxed max-w-2xl mx-auto">Absolute transparency in project economics. High yield potential with conservative estimates.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              variants={floatingAnimation}
              initial="hidden"
              whileInView="show"
              whileHover="hover"
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-neutral-900/50 border border-white/10 backdrop-blur-md flex flex-col relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-3xl -mr-10 -mt-10" />
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-rose-500/20 flex items-center justify-center border border-rose-500/30">
                  <IndianRupee className="w-5 h-5 text-rose-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Project Cost</h3>
              </div>
              <div className="text-5xl font-black text-white mb-2 relative z-10">₹74.35 <span className="text-2xl text-neutral-500 font-medium">Cr</span></div>
              <div className="mt-8 space-y-4 relative z-10">
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-neutral-400">Land Acquisition</span>
                  <span className="font-semibold text-white">₹62.35 Cr</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-400">Development</span>
                  <span className="font-semibold text-white">₹12.00 Cr</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              variants={floatingAnimation}
              initial="hidden"
              whileInView="show"
              whileHover="hover"
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-3xl bg-neutral-900/50 border border-brand-500/30 shadow-[0_0_30px_rgba(20,184,166,0.05)] backdrop-blur-md flex flex-col relative overflow-hidden transform md:-translate-y-4"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/20 rounded-full blur-3xl -mr-10 -mt-10" />
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-brand-500/20 flex items-center justify-center border border-brand-500/30">
                  <TrendingUp className="w-5 h-5 text-brand-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Profitability</h3>
              </div>
              <div className="text-5xl font-black text-brand-400 mb-2 relative z-10">₹52 <span className="text-2xl text-brand-400/60 font-medium">Cr</span></div>
              <p className="text-brand-300/80 mb-6 font-medium tracking-wide relative z-10">GROSS PROFIT</p>
              <div className="mt-auto bg-brand-500/10 rounded-2xl p-6 border border-brand-500/20 relative z-10">
                <div className="text-brand-400 font-bold mb-1">~70% Margin</div>
                <div className="text-sm text-brand-300/70">Highly lucrative return profile based on pre-launch figures.</div>
              </div>
            </motion.div>

            <motion.div 
              variants={floatingAnimation}
              initial="hidden"
              whileInView="show"
              whileHover="hover"
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-3xl bg-neutral-900/50 border border-white/10 backdrop-blur-md flex flex-col relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10" />
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                  <PieChart className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Revenue Profile</h3>
              </div>
              <div className="text-5xl font-black text-white mb-2 relative z-10">₹126.3 <span className="text-2xl text-neutral-500 font-medium">Cr</span></div>
              <div className="mt-8 space-y-4 relative z-10">
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-neutral-400">Pre-Launch Expected</span>
                  <span className="font-semibold text-white">₹126.3 Cr</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-400">Market Potential</span>
                  <span className="font-semibold text-blue-400">₹142.0+ Cr</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ROI Calculator & Location */}
      <section className="py-32 px-6 relative z-10">
         <div className="max-w-7xl mx-auto space-y-24">
            
            {/* ROI Calculator */}
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="bg-gradient-to-br from-neutral-900/50 via-neutral-900/80 to-neutral-950/50 border border-white/10 p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden shadow-2xl backdrop-blur-md"
            >
               <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-brand-600/10 rounded-full blur-[100px] pointer-events-none translate-x-1/3 -translate-y-1/3 z-0" />
               
               <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 relative z-10 items-center">
                  <div>
                     <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-sm font-medium text-brand-400 mb-6">
                        <Calculator className="w-4 h-4" />
                        Interactive Tool
                     </div>
                     <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">Calculate Your Stake</h2>
                     <p className="text-neutral-400 text-lg leading-relaxed mb-8">
                        Adjust the slider to simulate your investment ticket size and instantly view your projected share of the ₹52 Cr expected profit.
                     </p>

                     <div className="space-y-8">
                        <div>
                           <div className="flex justify-between mb-4">
                              <label className="text-white font-medium">Ticket Size (Investment)</label>
                              <span className="text-brand-400 font-bold text-xl">₹{ticketSize.toFixed(2)} Cr</span>
                           </div>
                           <input 
                              type="range" 
                              min="0.5" 
                              max="20" 
                              step="0.5"
                              value={ticketSize}
                              onChange={(e) => setTicketSize(parseFloat(e.target.value))}
                              className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-brand-500 hover:accent-brand-400 transition-all [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-brand-500 [&::-webkit-slider-thumb]:rounded-full [&::-moz-range-thumb]:bg-brand-500 [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:rounded-full"
                           />
                           <div className="flex justify-between text-xs text-neutral-500 mt-2 font-medium">
                              <span>₹0.5 Cr</span>
                              <span>₹20 Cr+</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="bg-neutral-950/80 rounded-3xl p-8 border border-white/5 backdrop-blur-xl relative shadow-[0_0_40px_rgba(0,0,0,0.5)]">
                     <div className="absolute inset-0 bg-gradient-to-b from-brand-500/5 to-transparent rounded-3xl pointer-events-none" />
                     <h3 className="text-lg font-medium text-neutral-400 mb-6">Projected Returns Summary</h3>
                     
                     <div className="space-y-6">
                        <div className="flex justify-between items-end border-b border-white/5 pb-4">
                           <span className="text-neutral-300">Base Investment</span>
                           <span className="text-2xl font-semibold text-white">₹{ticketSize.toFixed(2)} Cr</span>
                        </div>
                        <div className="flex justify-between items-end pb-6 border-b border-white/10">
                           <span className="text-neutral-300">Share of Profit (~70%)</span>
                           <span className="text-3xl font-bold text-brand-400">+ ₹{profitShare.toFixed(2)} Cr</span>
                        </div>
                        <div className="flex justify-between items-end pt-2">
                           <span className="text-lg font-medium text-white">Total Projected Value</span>
                           <div className="text-right">
                              <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-300">₹{totalReturn.toFixed(2)}</span>
                              <span className="text-2xl text-brand-300/50 font-bold ml-2">Cr</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </motion.div>

            {/* Location & Map */}
            <div id="map" className="grid lg:grid-cols-3 gap-12 items-center">
               <motion.div 
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="lg:col-span-1"
               >
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-sm font-medium text-blue-400 mb-6">
                     <MapPin className="w-4 h-4" />
                     Site & Context
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">Strategic Location</h2>
                  <p className="text-neutral-400 text-lg leading-relaxed mb-8">
                     Situated in a high-growth corridor just 90 minutes from Bangalore via the new expressway, ensuring maximum appreciation potential.
                  </p>

                  <div className="space-y-6">
                     <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex gap-4 items-start hover:bg-white/10 transition-colors cursor-default">
                        <div className="mt-1 w-10 h-10 rounded-full bg-brand-500/20 flex items-center justify-center flex-shrink-0">
                           <MapPin className="w-5 h-5 text-brand-400" />
                        </div>
                        <div>
                           <h4 className="text-white font-semibold mb-2">Site Address</h4>
                           <p className="text-neutral-400 text-sm leading-relaxed">
                              Chowdahalli Village, Kasaba Hobli, Mysuru. <br/>
                              (Survey Nos. 75, 78, 87, 81, 83)
                           </p>
                        </div>
                     </div>
                     <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex gap-4 items-start hover:bg-white/10 transition-colors cursor-default">
                        <div className="mt-1 w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                           <PieChart className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                           <h4 className="text-white font-semibold mb-2">Land Area</h4>
                           <p className="text-neutral-400 text-sm leading-relaxed">
                              14.5 Acres (631,620 sqft)
                           </p>
                        </div>
                     </div>
                  </div>
               </motion.div>

               <motion.div 
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="lg:col-span-2 h-[600px] w-full rounded-3xl overflow-hidden border border-white/10 relative shadow-2xl group bg-neutral-900"
               >
                  <div className="absolute inset-0 z-10 pointer-events-none rounded-3xl ring-1 ring-inset ring-white/10" />
                  <iframe 
                     src="https://app.aino.world/project/frame/$showLegend$/448524" 
                     style={{ border: "0px #ffffff none" }}
                     scrolling="no" 
                     frameBorder="1" 
                     marginHeight={0} 
                     marginWidth={0} 
                     width="100%" 
                     height="100%" 
                     allowFullScreen
                     className="w-full h-full relative z-0" 
                  />
               </motion.div>
            </div>

         </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 bg-neutral-950 text-center relative z-10 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="flex items-center gap-2">
             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center">
               <Building className="w-4 h-4 text-neutral-950" />
             </div>
             <span className="font-bold text-lg tracking-tight">Mysore<span className="text-brand-400">Prime</span></span>
           </div>
           <p className="text-neutral-600 text-sm font-medium">© {new Date().getFullYear()} MysorePrime Capital. This is not a solicitation for investment. For accredited investors only.</p>
        </div>
      </footer>
    </main>
  );
}

