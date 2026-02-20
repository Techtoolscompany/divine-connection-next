"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function SermonsPage() {
    const sermons = [
        { title: "The Power of Stillness", series: "Finding Peace", date: "Oct 15", image: "https://images.unsplash.com/photo-1507692049790-de58290a4334?q=80&w=2670&auto=format&fit=crop" },
        { title: "Walking on Water", series: "Faith Over Fear", date: "Oct 8", image: "https://images.unsplash.com/photo-1470225620800-db985fac68eb?q=80&w=2670&auto=format&fit=crop" },
        { title: "The Prodigal's Return", series: "Grace Unmeasured", date: "Oct 1", image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=2670&auto=format&fit=crop" },
        { title: "Building on the Rock", series: "Foundations", date: "Sep 24", image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2074&auto=format&fit=crop" },
        { title: "The Good Samaritan", series: "Love in Action", date: "Sep 17", image: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2670&auto=format&fit=crop" },
        { title: "David and Goliath", series: "Inner Giants", date: "Sep 10", image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=2522&auto=format&fit=crop" },
    ];

    return (
        <div className="flex flex-col min-h-screen bg-[#0a0a0a] text-white selection:bg-white selection:text-[#0a0a0a]">

            {/* Header Section */}
            <section className="pt-48 pb-24 px-6 lg:px-12 relative overflow-hidden">
                <div className="max-w-screen-xl mx-auto flex flex-col items-start border-b border-white/20 pb-16">
                    <ScrollReveal>
                        <span className="text-primary font-bold tracking-widest uppercase text-xs mb-8 block">Watch & Experience</span>
                    </ScrollReveal>

                    <h1 className="text-6xl md:text-[8vw] lg:text-[10vw] font-black uppercase tracking-tighter leading-[0.85] mb-8">
                        Latest <br /><span className="font-serif italic font-light tracking-tight text-white/50">Messages</span>
                    </h1>

                    <ScrollReveal delay={0.2}>
                        <div className="max-w-2xl ml-0 md:ml-24">
                            <p className="text-xl md:text-2xl font-serif italic text-white/80 leading-relaxed">
                                Dive into our archive of teachings, messages, and worship experiences. Equip yourself for the journey ahead.
                            </p>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Featured Sermon */}
            <section className="py-16 px-6 lg:px-12 relative z-10 w-full max-w-screen-2xl mx-auto">
                <ScrollReveal delay={0.2}>
                    <div className="group relative w-full aspect-video md:aspect-[21/9] overflow-hidden cursor-pointer flex flex-col justify-end p-8 md:p-16 border border-white/10 rounded-[2rem]">
                        {/* Image Background */}
                        <div
                            className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-[2s] ease-out group-hover:scale-105"
                            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2673&auto=format&fit=crop")' }}
                        />
                        {/* Gradient Overlays */}
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />
                        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90 transition-opacity duration-700" />

                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="size-20 md:size-32 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm bg-white/5 opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-500 delay-100">
                                <span className="material-symbols-outlined text-4xl md:text-6xl text-white ml-2">play_arrow</span>
                            </div>
                        </div>

                        <div className="relative z-10 max-w-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                            <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs md:text-sm mb-4 block">Featured Series</span>
                            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-white">
                                The Unseen Realm
                            </h2>
                            <p className="text-white/70 text-lg md:text-xl font-light leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200">
                                Join Pastor Rob Jones as we uncover the spiritual realities behind our physical world.
                            </p>
                            <span className="text-xs font-bold text-white/50 uppercase tracking-widest block opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-300">
                                Oct 22 &bull; Sunday 9AM
                            </span>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* Sermon Grid */}
            <section className="py-16 px-6 lg:px-12 relative z-10 w-full max-w-screen-2xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-16">
                    {sermons.map((sermon, i) => (
                        <ScrollReveal key={i} delay={0.1 * (i % 3)}>
                            <div className="group cursor-pointer">
                                <div className="relative w-full aspect-video overflow-hidden mb-6 border border-white/10 rounded-[2rem]">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                                        style={{ backgroundImage: `url(${sermon.image})` }}
                                    />
                                    <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors duration-700 flex items-center justify-center">
                                        <div className="size-16 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm bg-white/5 opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-500">
                                            <span className="material-symbols-outlined text-3xl text-white ml-1">play_arrow</span>
                                        </div>
                                    </div>
                                    <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-4 py-2 text-xs font-bold tracking-widest text-white border border-white/10 rounded-full">
                                        45:20
                                    </div>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-primary text-xs font-bold tracking-widest uppercase mb-3 block">{sermon.series}</span>
                                    <h3 className="text-2xl font-black uppercase tracking-tight mb-2 group-hover:text-primary transition-colors text-white">{sermon.title}</h3>
                                    <span className="text-white/50 font-light text-sm tracking-wide">{sermon.date} &bull; Pastor Rob Jones</span>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </section>

        </div>
    );
}
