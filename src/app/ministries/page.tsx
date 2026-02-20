"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Calendar, MapPin, Clock } from "lucide-react";

const ministries = [
    {
        id: "kids",
        title: "Kids Ministry",
        description: "Building a strong spiritual foundation in a fun, safe environment.",
        image: "https://images.unsplash.com/photo-1540479859555-17af45c78602?q=80&w=2670&auto=format&fit=crop"
    },
    {
        id: "youth",
        title: "Youth Core",
        description: "Empowering the next generation to lead and impact their world.",
        image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=2669&auto=format&fit=crop"
    },
    {
        id: "young-adults",
        title: "Young Adults",
        description: "Navigating life, career, and faith together in authentic community.",
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2670&auto=format&fit=crop"
    },
    {
        id: "womens",
        title: "Sisterhood",
        description: "Connecting women across generations for mentorship and encouragement.",
        image: "https://images.unsplash.com/photo-1502444330042-d1a1ddf9bb5b?q=80&w=2673&auto=format&fit=crop"
    },
    {
        id: "mens",
        title: "Mens Fellowship",
        description: "Building strong men who lead their families and communities with integrity.",
        image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=2670&auto=format&fit=crop"
    },
    {
        id: "worship",
        title: "Worship & Arts",
        description: "Using our creativity and gifts to create atmospheres of worship.",
        image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2671&auto=format&fit=crop"
    }
];

const events = [
    {
        title: "Night of Worship",
        date: "Mar 15, 2026",
        time: "7:00 PM",
        location: "Main Sanctuary",
        type: "Worship",
    },
    {
        title: "Community Outreach",
        date: "Mar 22, 2026",
        time: "9:00 AM",
        location: "City Park",
        type: "Outreach",
    },
    {
        title: "Youth Retreat Weekend",
        date: "Apr 05, 2026",
        time: "All Day",
        location: "Mountain Camp",
        type: "Youth",
    }
];

export default function MinistriesAndEvents() {
    return (
        <div className="flex flex-col min-h-screen bg-[#fafafa] text-[#0a0a0a] selection:bg-[#0a0a0a] selection:text-[#fafafa]">
            {/* Header Section */}
            <section className="pt-48 pb-24 px-6 lg:px-12 relative overflow-hidden bg-[#0a0a0a] text-white selection:bg-white selection:text-[#0a0a0a]">
                <div className="max-w-screen-xl mx-auto flex flex-col items-start border-b border-white/20 pb-16">
                    <ScrollReveal>
                        <span className="text-primary font-bold tracking-widest uppercase text-xs mb-8 block">Find Your Place</span>
                    </ScrollReveal>

                    <h1 className="text-6xl md:text-[8vw] lg:text-[10vw] font-black uppercase tracking-tighter leading-[0.85] mb-8">
                        Ministries & <br /><span className="font-serif italic font-light tracking-tight text-white/50">Events</span>
                    </h1>

                    <ScrollReveal delay={0.2}>
                        <div className="max-w-2xl ml-0 md:ml-24">
                            <p className="text-xl md:text-2xl font-serif italic text-white/80 leading-relaxed">
                                We believe we are called to grow together. Discover a community where you can build relationships, grow your faith, and use your gifts to serve others.
                            </p>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Ministries Editorial Layout */}
            <section id="ministries" className="py-32 bg-white text-[#0a0a0a] px-6 lg:px-12 relative z-10 w-full mx-auto">
                <div className="max-w-screen-xl mx-auto flex flex-col items-start border-b border-black/10 pb-16 mb-16">
                    <ScrollReveal>
                        <span className="text-primary font-bold tracking-widest uppercase text-xs mb-8 block px-4 py-2 bg-primary/10 rounded-full w-max">Get Involved</span>
                    </ScrollReveal>

                    <h2 className="text-5xl md:text-7xl lg:text-[8vw] font-black uppercase tracking-tighter leading-[0.85] mb-8 text-[#0a0a0a]">
                        Our <br /><span className="font-serif italic font-light tracking-tight text-black/40">Ministries</span>
                    </h2>

                    <ScrollReveal delay={0.2}>
                        <div className="max-w-2xl ml-0 md:ml-24">
                            <p className="text-xl md:text-2xl font-serif italic text-black/70 leading-relaxed">
                                Find the perfect group to connect with, whether you are looking for community, discipleship, or a place to serve.
                            </p>
                        </div>
                    </ScrollReveal>
                </div>

                <div className="w-full max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-12">
                    {ministries.map((ministry, idx) => (
                        <ScrollReveal key={ministry.id} delay={0.1 * idx}>
                            <div className="group relative w-full aspect-[4/5] overflow-hidden cursor-pointer flex flex-col justify-end p-8 md:p-12 rounded-[2rem] shadow-xl hover:shadow-2xl transition-shadow duration-700">
                                {/* Image Background */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-[2s] ease-out group-hover:scale-105"
                                    style={{ backgroundImage: `url(${ministry.image})` }}
                                />
                                {/* Gradient Overlays */}
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />
                                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-700" />

                                <div className="relative z-10 translate-y-8 group-hover:translate-y-0 transition-transform duration-700 ease-[0.16,1,0.3,1] text-white">
                                    <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 px-3 py-1 bg-white/10 rounded-full w-max backdrop-blur-sm border border-white/20">
                                        0{idx + 1}
                                    </span>
                                    <h3 className="text-4xl lg:text-5xl font-black uppercase tracking-tight mb-4 group-hover:text-primary transition-colors">
                                        {ministry.title}
                                    </h3>
                                    <p className="text-white/80 font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200">
                                        {ministry.description}
                                    </p>
                                    <button className="mt-8 flex items-center gap-4 text-xs font-bold uppercase tracking-widest hover:text-white text-white/60 transition-colors opacity-0 group-hover:opacity-100 duration-700 delay-300">
                                        <div className="size-10 rounded-full border border-white/20 group-hover:border-primary flex items-center justify-center transition-colors">
                                            <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">arrow_right_alt</span>
                                        </div>
                                        Join Group
                                    </button>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </section>

            {/* Event List Section */}
            <section id="events" className="py-32 px-6 lg:px-12 bg-[#0a0a0a] text-white relative z-10 w-full mx-auto">
                <div className="max-w-screen-xl mx-auto flex flex-col items-start border-b border-white/20 pb-16 mb-16">
                    <ScrollReveal>
                        <span className="text-primary font-bold tracking-widest uppercase text-xs mb-8 block">Join Us</span>
                    </ScrollReveal>

                    <h2 className="text-5xl md:text-7xl lg:text-[8vw] font-black uppercase tracking-tighter leading-[0.85] mb-8">
                        Upcoming <br /><span className="font-serif italic font-light tracking-tight text-white/50">Events</span>
                    </h2>

                    <ScrollReveal delay={0.2}>
                        <div className="max-w-2xl ml-0 md:ml-24">
                            <p className="text-xl md:text-2xl font-serif italic text-white/80 leading-relaxed">
                                Stay connected and get involved. There is always something happening at Divine Connection.
                            </p>
                        </div>
                    </ScrollReveal>
                </div>

                <div className="max-w-screen-xl mx-auto flex flex-col gap-8">
                    {events.map((event, idx) => (
                        <ScrollReveal key={idx} delay={0.1 * idx}>
                            <div className="group relative w-full border border-white/10 hover:border-primary/50 bg-white/5 backdrop-blur-sm p-8 md:p-12 rounded-[2rem] transition-all duration-500 overflow-hidden flex flex-col md:flex-row gap-8 md:items-center justify-between">
                                {/* Hover Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                                <div className="flex flex-col md:flex-row gap-8 lg:gap-16 md:items-center relative z-10">
                                    {/* Date Block */}
                                    <div className="flex flex-col">
                                        <span className="text-primary font-bold uppercase text-xs tracking-widest mb-2">{event.date.split(' ')[0]}</span>
                                        <span className="text-4xl md:text-6xl font-serif italic font-light text-white leading-none">
                                            {event.date.split(' ')[1].replace(',', '')}
                                        </span>
                                    </div>

                                    {/* Event Details */}
                                    <div className="flex flex-col">
                                        <div className="flex items-center gap-4 mb-4">
                                            <h3 className="text-2xl lg:text-4xl font-black uppercase tracking-tight">{event.title}</h3>
                                            <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-white/10 text-white/80 border border-white/10">
                                                {event.type}
                                            </span>
                                        </div>

                                        <div className="flex flex-wrap gap-6 text-sm md:text-base text-white/60 font-light">
                                            <div className="flex items-center gap-2">
                                                <Clock size={16} className="text-primary" />
                                                {event.time}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <MapPin size={16} className="text-primary" />
                                                {event.location}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Action button */}
                                <div className="relative z-10 shrink-0 mt-4 md:mt-0">
                                    <button className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors">
                                        <div className="size-12 rounded-full border border-white/20 group-hover:border-primary flex items-center justify-center transition-colors">
                                            <span className="material-symbols-outlined text-xl transition-transform group-hover:translate-x-1">arrow_right_alt</span>
                                        </div>
                                        Details
                                    </button>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="bg-primary text-white py-32 px-6 lg:px-12 flex flex-col items-center justify-center text-center">
                <ScrollReveal>
                    <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-8">
                        Join Us <span className="font-serif italic font-light">This Sunday</span>
                    </h2>
                    <Link href="/connect" className="group mt-4 inline-flex items-center gap-4 bg-white text-[#0a0a0a] px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 transition-all duration-500">
                        Plan Your Visit
                        <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                    </Link>
                </ScrollReveal>
            </section>
        </div>
    );
}
