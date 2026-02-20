"use client";

import { AnimatedText } from "@/components/ui/AnimatedText";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Giving() {
    const [frequency, setFrequency] = useState("One-time");
    const [amount, setAmount] = useState<string | null>(null);

    const amounts = ["25", "50", "100", "250", "500"];

    return (
        <div className="flex flex-col min-h-screen bg-[#fafafa]">

            {/* 
        ======================================================================
        01. IMMERSIVE HERO
        ======================================================================
      */}
            <section className="relative h-[60vh] min-h-[500px] w-full flex flex-col items-center justify-center px-6 lg:px-12 overflow-hidden bg-[#0a0a0a]">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600351235129-bd8d1bf685b8?q=80&w=2673&auto=format&fit=crop")' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/50" />

                <div className="relative z-10 text-center max-w-4xl mx-auto mt-20">
                    <ScrollReveal direction="up" className="mb-6">
                        <span className="text-primary font-bold tracking-widest uppercase text-xs block">Generosity</span>
                    </ScrollReveal>
                    <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter mb-6 leading-[0.85]">
                        Sow A <br />
                        <span className="text-transparent border-text-white" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.8)' }}>Seed</span>
                    </h1>
                    <ScrollReveal direction="up" delay={0.2}>
                        <p className="text-white/80 text-lg md:text-xl font-serif italic max-w-2xl mx-auto leading-relaxed">
                            Your generosity helps us reach more people with the love of Christ. Every gift plants a seed for change in our community.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* 
        ======================================================================
        02. GIVING PORTAL
        ======================================================================
      */}
            <section className="py-24 px-6 lg:px-12 relative z-20 -mt-32">
                <div className="max-w-3xl mx-auto">
                    <ScrollReveal>
                        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-black/5">

                            <div className="mb-12 text-center">
                                <h2 className="text-3xl font-black uppercase tracking-tight text-[#0a0a0a] mb-2">Make a Contribution</h2>
                                <div className="w-12 h-1 bg-primary mx-auto rounded-full" />
                            </div>

                            {/* Frequency */}
                            <div className="mb-10">
                                <div className="flex p-1 bg-black/5 rounded-full relative">
                                    {["One-time", "Recurring Monthly"].map((freq) => (
                                        <button
                                            key={freq}
                                            onClick={() => setFrequency(freq)}
                                            className={`flex-1 py-3 text-sm font-bold uppercase tracking-widest rounded-full transition-all duration-300 relative z-10 ${frequency === freq ? 'text-white' : 'text-[#0a0a0a]/60 hover:text-[#0a0a0a]'
                                                }`}
                                        >
                                            {freq}
                                        </button>
                                    ))}
                                    {/* Sliding Background */}
                                    <div
                                        className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-[#0a0a0a] rounded-full transition-transform duration-500 ease-[0.16,1,0.3,1] ${frequency === 'Recurring Monthly' ? 'translate-x-[calc(100%+4px)]' : 'translate-x-0'
                                            }`}
                                    />
                                </div>
                            </div>

                            {/* Fund Selection */}
                            <div className="mb-10">
                                <label className="block text-xs font-bold uppercase tracking-widest text-[#0a0a0a]/50 mb-4">Select Fund</label>
                                <div className="relative group">
                                    <select className="w-full bg-transparent border-b-2 border-black/10 py-4 text-[#0a0a0a] text-lg font-serif italic appearance-none focus:outline-none focus:border-primary transition-colors cursor-pointer rounded-none">
                                        <option value="general">General Tithes & Offerings</option>
                                        <option value="missions">Global Missions</option>
                                        <option value="building">Building Fund - Suitland Campus</option>
                                        <option value="youth">Youth Mentorship Program</option>
                                    </select>
                                    <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-[#0a0a0a]/40 pointer-events-none group-hover:text-primary transition-colors">expand_more</span>
                                </div>
                            </div>

                            {/* Amount Selection */}
                            <div className="mb-10">
                                <label className="block text-xs font-bold uppercase tracking-widest text-[#0a0a0a]/50 mb-4">Select Amount</label>
                                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                                    {amounts.map((val) => (
                                        <button
                                            key={val}
                                            onClick={() => setAmount(val)}
                                            className={`h-14 font-bold border-2 transition-all duration-300 ${amount === val
                                                    ? 'border-[#0a0a0a] bg-[#0a0a0a] text-white'
                                                    : 'border-black/10 bg-transparent text-[#0a0a0a] hover:border-black/30'
                                                }`}
                                        >
                                            ${val}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Custom Amount */}
                            <div className="mb-12">
                                <label className="block text-xs font-bold uppercase tracking-widest text-[#0a0a0a]/50 mb-4">Or enter custom amount</label>
                                <div className="relative flex items-center border-b-2 border-black/10 focus-within:border-primary transition-colors">
                                    <span className="text-2xl font-black text-[#0a0a0a] mr-2">$</span>
                                    <input
                                        type="number"
                                        placeholder="0.00"
                                        className="w-full py-4 bg-transparent text-3xl font-black text-[#0a0a0a] focus:outline-none placeholder:text-black/20"
                                        onChange={(e) => setAmount(e.target.value)}
                                        value={amount && !amounts.includes(amount) ? amount : ""}
                                    />
                                </div>
                            </div>

                            {/* Submit */}
                            <button className="w-full bg-primary hover:bg-primary/90 text-white h-16 rounded-none font-bold uppercase tracking-widest text-sm transition-all duration-300 flex items-center justify-center gap-3 group">
                                Give Now
                                <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                            </button>

                            <div className="mt-8 flex items-center justify-center gap-6 opacity-40">
                                <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase">
                                    <span className="material-symbols-outlined text-sm">lock</span>
                                    Secure PCI
                                </div>
                                <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase">
                                    <span className="material-symbols-outlined text-sm">verified</span>
                                    SSL Encrypted
                                </div>
                            </div>

                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* 
        ======================================================================
        03. IMPACT SECTION
        ======================================================================
      */}
            <section className="py-24 px-6 lg:px-12 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-20">
                        <ScrollReveal>
                            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter text-[#0a0a0a] mb-6">
                                Where Your <br className="md:hidden" />
                                <span className="text-black/30">Seeds Go</span>
                            </h2>
                        </ScrollReveal>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
                        {[
                            { icon: "restaurant", title: "Food Drive", desc: "Providing meals to families in our community facing food insecurity." },
                            { icon: "school", title: "Youth Mentorship", desc: "Supporting after-school programs and resources for local students." },
                            { icon: "public", title: "Global Missions", desc: "Expanding our reach to international mission trips and sustainable projects." }
                        ].map((item, index) => (
                            <ScrollReveal key={index} delay={index * 0.1}>
                                <div className="group border-t-2 border-black/10 pt-8 hover:border-primary transition-colors duration-500">
                                    <div className="size-16 bg-[#fafafa] flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                                        <span className="material-symbols-outlined text-3xl text-primary">{item.icon}</span>
                                    </div>
                                    <h3 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#0a0a0a] group-hover:text-primary transition-colors">{item.title}</h3>
                                    <p className="text-[#0a0a0a]/60 font-serif italic text-lg leading-relaxed">{item.desc}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
}
