"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function ConnectPage() {
    return (
        <div className="flex flex-col min-h-screen bg-[#0a0a0a] text-white selection:bg-white selection:text-[#0a0a0a]">

            {/* Header Section */}
            <section className="pt-48 pb-24 px-6 lg:px-12 relative overflow-hidden">
                <div className="max-w-screen-xl mx-auto flex flex-col items-start border-b border-white/20 pb-16">
                    <ScrollReveal>
                        <span className="text-primary font-bold tracking-widest uppercase text-xs mb-8 block">Welcome Home</span>
                    </ScrollReveal>

                    <h1 className="text-6xl md:text-[8vw] lg:text-[10vw] font-black uppercase tracking-tighter leading-[0.85] mb-8">
                        Plan A <br /><span className="font-serif italic font-light tracking-tight text-white/50">Visit</span>
                    </h1>

                    <ScrollReveal delay={0.2}>
                        <div className="max-w-2xl ml-0 md:ml-24">
                            <p className="text-xl md:text-2xl font-serif italic text-white/80 leading-relaxed">
                                We can't wait to meet you. Let us know you're coming so our team can prepare a special welcome gift for you and your family.
                            </p>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-16 px-6 lg:px-12 relative z-10 w-full max-w-screen-xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">

                    {/* Info Side */}
                    <div className="lg:col-span-5 flex flex-col gap-16">
                        <ScrollReveal delay={0.1}>
                            <div className="group border-l border-white/20 pl-8 hover:border-primary transition-colors duration-500">
                                <h3 className="text-3xl font-black uppercase tracking-tight mb-8">What to expect</h3>
                                <ul className="space-y-10">
                                    <li className="flex flex-col gap-2">
                                        <div className="flex items-center gap-4 text-primary">
                                            <span className="material-symbols-outlined text-2xl">music_note</span>
                                            <h4 className="font-bold text-lg uppercase tracking-widest text-white">Passionate Worship</h4>
                                        </div>
                                        <p className="text-white/60 font-light leading-relaxed pl-10">Dynamic, contemporary worship that invites you into God's presence.</p>
                                    </li>
                                    <li className="flex flex-col gap-2">
                                        <div className="flex items-center gap-4 text-primary">
                                            <span className="material-symbols-outlined text-2xl">menu_book</span>
                                            <h4 className="font-bold text-lg uppercase tracking-widest text-white">Practical Teaching</h4>
                                        </div>
                                        <p className="text-white/60 font-light leading-relaxed pl-10">Biblical truths presented in a way that applies to your everyday life.</p>
                                    </li>
                                    <li className="flex flex-col gap-2">
                                        <div className="flex items-center gap-4 text-primary">
                                            <span className="material-symbols-outlined text-2xl">child_care</span>
                                            <h4 className="font-bold text-lg uppercase tracking-widest text-white">DCPM Kids</h4>
                                        </div>
                                        <p className="text-white/60 font-light leading-relaxed pl-10">Safe, fun, and age-appropriate environments for your children.</p>
                                    </li>
                                </ul>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={0.2}>
                            <div className="group border-l border-white/20 pl-8 hover:border-primary transition-colors duration-500">
                                <h3 className="text-3xl font-black uppercase tracking-tight mb-8">Service Times</h3>
                                <p className="text-white/60 font-light mb-8">Join us every week at our main campus.</p>

                                <div className="flex flex-col gap-6">
                                    <div className="flex justify-between items-center pb-6 border-b border-white/10">
                                        <span className="font-light text-lg">Sunday Morning</span>
                                        <span className="font-bold tracking-widest text-primary">9:00 AM & 11:00 AM</span>
                                    </div>
                                    <div className="flex justify-between items-center pb-6 border-b border-white/10">
                                        <span className="font-light text-lg">Wednesday Night</span>
                                        <span className="font-bold tracking-widest text-primary">7:00 PM</span>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>

                    {/* Form Side */}
                    <div className="lg:col-span-7">
                        <ScrollReveal delay={0.3}>
                            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 md:p-16 relative overflow-hidden group rounded-[2rem]">
                                {/* Hover Gradient Overlays */}
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none group-hover:bg-primary/30 transition-colors duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />

                                <div className="relative z-10 mb-12">
                                    <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-4 block">RSVP</span>
                                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">Let Us Know <br /><span className="text-white/50">You're Coming</span></h2>
                                </div>

                                <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase">First Name</label>
                                            <input type="text" className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder:text-white/20 font-light" placeholder="John" />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase">Last Name</label>
                                            <input type="text" className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder:text-white/20 font-light" placeholder="Doe" />
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <label className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase">Email Address</label>
                                        <input type="email" className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder:text-white/20 font-light" placeholder="john@example.com" />
                                    </div>

                                    <div className="space-y-3">
                                        <label className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase">Date of Visit</label>
                                        <input type="date" className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder:text-white/20 font-light" />
                                    </div>

                                    <div className="space-y-3">
                                        <label className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase">Bringing Kids?</label>
                                        <select className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-primary transition-colors font-light appearance-none rounded-none cursor-pointer">
                                            <option className="bg-[#1a1a1a]">Select an option</option>
                                            <option className="bg-[#1a1a1a]">No kids this time</option>
                                            <option className="bg-[#1a1a1a]">Yes, 1-2 kids</option>
                                            <option className="bg-[#1a1a1a]">Yes, 3+ kids</option>
                                        </select>
                                    </div>

                                    <button type="submit" className="w-full py-5 bg-white text-[#0a0a0a] hover:bg-primary hover:text-white font-bold uppercase tracking-widest text-xs transition-colors mt-8 flex items-center justify-center gap-4 group/btn">
                                        Confirm Visit
                                        <span className="material-symbols-outlined text-lg group-hover/btn:translate-x-1 transition-transform">arrow_right_alt</span>
                                    </button>
                                </form>
                            </div>
                        </ScrollReveal>
                    </div>

                </div>
            </section>
        </div>
    );
}
