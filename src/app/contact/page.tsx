"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function Contact() {
    return (
        <div className="flex flex-col min-h-screen bg-[#fafafa]">

            {/* 
        ======================================================================
        01. MINIMAL HEADER
        ======================================================================
      */}
            <section className="pt-40 pb-20 px-6 lg:px-12 text-center max-w-4xl mx-auto">
                <ScrollReveal direction="up" className="mb-4">
                    <span className="text-primary font-bold tracking-widest uppercase text-xs">Get in Touch</span>
                </ScrollReveal>
                <ScrollReveal direction="up" delay={0.1}>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-[#0a0a0a] mb-6 leading-[0.85]">
                        Contact <br />
                        <span className="text-black/30">Us</span>
                    </h1>
                </ScrollReveal>
                <ScrollReveal direction="up" delay={0.2}>
                    <p className="text-xl text-[#0a0a0a]/60 font-serif italic max-w-2xl mx-auto leading-relaxed">
                        We would love to hear from you. Visit us this Sunday, give us a call, or send us a message.
                    </p>
                </ScrollReveal>
            </section>

            {/* 
        ======================================================================
        02. CONTENT GRID
        ======================================================================
      */}
            <section className="py-12 px-6 lg:px-12 max-w-7xl mx-auto w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* Info Side */}
                    <div className="flex flex-col gap-12">

                        {/* Visit Us */}
                        <ScrollReveal direction="up">
                            <div className="flex gap-6 group">
                                <div className="size-16 bg-[#0a0a0a] rounded-none flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                                    <span className="material-symbols-outlined text-white text-2xl">location_on</span>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black uppercase tracking-tight text-[#0a0a0a] mb-2">Visit Us</h3>
                                    <p className="text-[#0a0a0a]/60 font-serif italic text-lg leading-relaxed mb-4">
                                        3926 Bexley Place<br />
                                        Suitland, MD 20746
                                    </p>
                                    <a
                                        href="https://maps.google.com/?q=3926+Bexley+Place,+Suitland,+MD+20746"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0a0a0a] hover:text-primary transition-colors"
                                    >
                                        Get Directions
                                        <span className="material-symbols-outlined text-sm">arrow_outward</span>
                                    </a>
                                </div>
                            </div>
                        </ScrollReveal>

                        {/* Contact Info */}
                        <ScrollReveal direction="up" delay={0.1}>
                            <div className="flex gap-6 group">
                                <div className="size-16 bg-[#0a0a0a] rounded-none flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                                    <span className="material-symbols-outlined text-white text-2xl">contact_support</span>
                                </div>
                                <div className="w-full">
                                    <h3 className="text-2xl font-black uppercase tracking-tight text-[#0a0a0a] mb-6">Contact Info</h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                                        <div className="border-l-2 border-black/10 pl-6">
                                            <span className="text-xs font-bold uppercase tracking-widest text-[#0a0a0a]/40 block mb-2">Phone</span>
                                            <a href="tel:301-736-6200" className="text-lg font-serif italic text-[#0a0a0a] hover:text-primary transition-colors">(301) 736-6200</a>
                                        </div>
                                        <div className="border-l-2 border-black/10 pl-6">
                                            <span className="text-xs font-bold uppercase tracking-widest text-[#0a0a0a]/40 block mb-2">Email</span>
                                            <a href="mailto:info@dcpministry.org" className="text-lg font-serif italic text-[#0a0a0a] hover:text-primary transition-colors break-all">info@dcpministry.org</a>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </ScrollReveal>

                        {/* Service Times */}
                        <ScrollReveal direction="up" delay={0.2}>
                            <div className="flex gap-6 group">
                                <div className="size-16 bg-[#0a0a0a] rounded-none flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                                    <span className="material-symbols-outlined text-white text-2xl">schedule</span>
                                </div>
                                <div className="w-full">
                                    <h3 className="text-2xl font-black uppercase tracking-tight text-[#0a0a0a] mb-6">Service Times</h3>

                                    <div className="flex flex-col gap-4">
                                        {[
                                            { name: "Sunday Morning Glory", time: "9:00 AM" },
                                            { name: "Morning Corporate Prayer", time: "9:30 AM" },
                                            { name: "Sunday Worship", time: "11:00 AM" }
                                        ].map((service, i) => (
                                            <div key={i} className="flex justify-between items-end border-b-2 border-black/10 pb-4">
                                                <span className="text-[#0a0a0a]/60 font-serif italic text-lg">{service.name}</span>
                                                <span className="text-lg font-black tracking-tight text-[#0a0a0a]">{service.time}</span>
                                            </div>
                                        ))}
                                    </div>

                                </div>
                            </div>
                        </ScrollReveal>

                    </div>

                    {/* Map Image Side */}
                    <ScrollReveal direction="up" delay={0.3} className="h-full">
                        <div className="relative h-[500px] lg:h-full min-h-[600px] w-full bg-[#0a0a0a] overflow-hidden group">
                            <div
                                className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-luminosity transition-transform duration-[2s] group-hover:scale-105"
                                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDKUYDv2qKP5FPTPd5VZvszSdjaPATw88EsGuXO_9V-ybQsW5vwj9yi_zplPG0fE_svrvQ5_z_V0K5VSnQ_dEzo87fMxzGU8rWWDB1qNIiFIe1NB3ELt1EeI1z69Ubt_ZaseitniZrqWpJLWTCUpvGgHOPCgl8-CIIv41zMCMMHKdADpxUtY8DRV8W1jSXPjcc6SLNLFKzKhcw8P8YGST_aKnCqjFpFiejyGKsvFwyG0VfsnFEh839Z3K7OsP1-TsCo-jhnT70N7Q4")' }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />

                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                                <div className="size-20 bg-primary flex items-center justify-center animate-bounce shadow-premium">
                                    <span className="material-symbols-outlined text-white text-3xl">location_on</span>
                                </div>
                            </div>

                        </div>
                    </ScrollReveal>

                </div>
            </section>

            {/* 
        ======================================================================
        03. CONNECT CTA
        ======================================================================
      */}
            <section className="py-32 px-6 lg:px-12">
                <ScrollReveal>
                    <div className="max-w-7xl mx-auto bg-[#0a0a0a] p-12 md:p-24 relative overflow-hidden text-center group">

                        {/* Background elements */}
                        <div className="absolute inset-0 opacity-20 transition-opacity duration-700 group-hover:opacity-40"
                            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2673&auto=format&fit=crop")', backgroundSize: 'cover', backgroundPosition: 'center', mixBlendMode: 'luminosity' }} />
                        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-transparent to-[#0a0a0a]" />

                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white mb-6">
                                First Time <span className="text-white/30">Guest?</span>
                            </h2>
                            <p className="text-white/60 font-serif italic text-xl max-w-2xl mx-auto mb-12">
                                We'd love to connect with you. Fill out our digital connect card so we can welcome you properly.
                            </p>

                            <Link href="/connect" className="inline-flex items-center gap-4 bg-white text-[#0a0a0a] px-8 py-5 font-bold uppercase tracking-widest text-xs hover:bg-primary hover:text-white transition-all duration-300">
                                Connect Card
                                <span className="material-symbols-outlined text-lg">arrow_right_alt</span>
                            </Link>
                        </div>

                    </div>
                </ScrollReveal>
            </section>

        </div>
    );
}
