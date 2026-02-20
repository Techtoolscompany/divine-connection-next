"use client";

import Link from "next/link";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Calendar, MapPin, Clock } from "lucide-react";



export default function About() {
    return (
        <div className="flex flex-col min-h-screen bg-[#fafafa] text-[#0a0a0a] selection:bg-[#0a0a0a] selection:text-[#fafafa]">
            {/* Header Section */}
            <section className="pt-48 pb-24 px-6 lg:px-12 relative overflow-hidden">
                <div className="max-w-screen-xl mx-auto flex flex-col items-start">
                    <ScrollReveal>
                        <span className="text-primary font-bold tracking-widest uppercase text-xs mb-8 block">About Us</span>
                    </ScrollReveal>

                    <h1 className="text-6xl md:text-[8vw] lg:text-[10vw] font-black uppercase tracking-tighter leading-[0.85] mb-8">
                        Our <span className="font-serif italic font-light tracking-tight text-black/90">Story</span>
                    </h1>

                    <ScrollReveal delay={0.2}>
                        <div className="max-w-3xl ml-0 md:ml-24">
                            <p className="text-2xl md:text-4xl font-serif italic text-black/80 leading-relaxed mb-8">
                                A diverse and inclusive community, driven to make the world a better place—starting in our own backyard.
                            </p>
                            <p className="text-lg text-black/60 font-light leading-relaxed">
                                Community is everything. It’s who we are and how things get done. Everyone here is motivated by a deep commitment to making sure each person and family feels welcome and included. When everyone feels like they belong, we are stronger and smarter together. You can see these values cultivated in every experience.
                            </p>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Core Values Section */}
            <section className="py-32 bg-[#0a0a0a] text-white px-6 lg:px-12 relative">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />

                <div className="max-w-screen-xl mx-auto">
                    <ScrollReveal>
                        <div className="flex flex-col md:flex-row gap-6 md:items-end justify-between mb-24 lg:mb-32 border-b border-white/20 pb-12">
                            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
                                Core <br /><span className="font-serif italic font-light tracking-tight text-white/60">Values</span>
                            </h2>
                            <p className="max-w-md text-white/50 font-light text-lg">
                                The foundational beliefs that guide our ministry, our community, and our daily lives in Christ.
                            </p>
                        </div>
                    </ScrollReveal>

                    <div className="flex overflow-x-auto gap-6 sm:gap-8 pb-12 pt-4 snap-x snap-mandatory scrollbar-hide relative z-10 -mx-6 px-6 lg:-mx-12 lg:px-12">
                        {/* Value 1 */}
                        <ScrollReveal delay={0.1}>
                            <div className="min-w-[85vw] sm:min-w-[400px] flex flex-col bg-white/5 border border-white/10 rounded-[2rem] p-8 sm:p-12 snap-center group hover:bg-white/10 transition-colors h-full">
                                <span className="text-primary font-bold tracking-widest text-xs mb-8 block px-4 py-2 bg-primary/10 rounded-full w-max">01</span>
                                <h3 className="text-3xl font-black uppercase tracking-tight mb-6 group-hover:text-primary transition-colors">The Lordship of Jesus Christ</h3>
                                <p className="text-white/60 font-light leading-relaxed text-lg flex-1">
                                    We acknowledge Jesus Christ as the head of our church and fully submit ourselves to His will. In every aspect of our ministry, our goal is always to honor and glorify the Lord Jesus Christ.
                                </p>
                            </div>
                        </ScrollReveal>

                        {/* Value 2 */}
                        <ScrollReveal delay={0.2}>
                            <div className="min-w-[85vw] sm:min-w-[400px] flex flex-col bg-white/5 border border-white/10 rounded-[2rem] p-8 sm:p-12 snap-center group hover:bg-white/10 transition-colors h-full">
                                <span className="text-primary font-bold tracking-widest text-xs mb-8 block px-4 py-2 bg-primary/10 rounded-full w-max">02</span>
                                <h3 className="text-3xl font-black uppercase tracking-tight mb-6 group-hover:text-primary transition-colors">Bible-Centered Teaching</h3>
                                <p className="text-white/60 font-light leading-relaxed text-lg flex-1">
                                    We believe the Bible is God's inspired authoritative and trustworthy rule of faith and practice. We submit ourselves to its teaching, and yield our lives to become what Christ desires.
                                </p>
                            </div>
                        </ScrollReveal>

                        {/* Value 3 */}
                        <ScrollReveal delay={0.3}>
                            <div className="min-w-[85vw] sm:min-w-[400px] flex flex-col bg-white/5 border border-white/10 rounded-[2rem] p-8 sm:p-12 snap-center group hover:bg-white/10 transition-colors h-full">
                                <span className="text-primary font-bold tracking-widest text-xs mb-8 block px-4 py-2 bg-primary/10 rounded-full w-max">03</span>
                                <h3 className="text-3xl font-black uppercase tracking-tight mb-6 group-hover:text-primary transition-colors">The Power of Prayer</h3>
                                <p className="text-white/60 font-light leading-relaxed text-lg flex-1">
                                    We believe in the power of prayer. Therefore, the ministries and activities of our church will be characterized by a reliance on personal and corporate prayer in all areas of our lives.
                                </p>
                            </div>
                        </ScrollReveal>

                        {/* Value 4 */}
                        <ScrollReveal delay={0.4}>
                            <div className="min-w-[85vw] sm:min-w-[400px] flex flex-col bg-white/5 border border-white/10 rounded-[2rem] p-8 sm:p-12 snap-center group hover:bg-white/10 transition-colors h-full">
                                <span className="text-primary font-bold tracking-widest text-xs mb-8 block px-4 py-2 bg-primary/10 rounded-full w-max">04</span>
                                <h3 className="text-3xl font-black uppercase tracking-tight mb-6 group-hover:text-primary transition-colors">Evangelism & Missions</h3>
                                <p className="text-white/60 font-light leading-relaxed text-lg flex-1">
                                    We believe in the Great Commission commanded to us by Jesus Christ and we are committed to reaching unsaved and unchurched people locally, nationally and worldwide.
                                </p>
                            </div>
                        </ScrollReveal>

                        {/* Value 5 */}
                        <ScrollReveal delay={0.5}>
                            <div className="min-w-[85vw] sm:min-w-[400px] flex flex-col bg-white/5 border border-white/10 rounded-[2rem] p-8 sm:p-12 snap-center group hover:bg-white/10 transition-colors h-full">
                                <span className="text-primary font-bold tracking-widest text-xs mb-8 block px-4 py-2 bg-primary/10 rounded-full w-max">05</span>
                                <h3 className="text-3xl font-black uppercase tracking-tight mb-6 group-hover:text-primary transition-colors">The Family</h3>
                                <p className="text-white/60 font-light leading-relaxed text-lg flex-1">
                                    We believe God ordained the family to glorify Him. We are committed to cultivating an atmosphere which promotes spiritual growth and discipleship within the family unit.
                                </p>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Leadership Section */}
            <section className="py-32 px-6 lg:px-12 bg-white relative">
                <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-32">
                    <div className="lg:w-1/3">
                        <ScrollReveal>
                            <span className="text-primary font-bold tracking-widest uppercase text-xs mb-8 block">Leadership</span>
                            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-8">
                                Meet <br />Our <span className="font-serif italic font-light text-black/40">Pastors</span>
                            </h2>
                            <p className="text-black/60 font-light leading-relaxed max-w-sm">
                                Our Leadership Team works together to shape the vision and direction of Divine Connection Praise Ministry.
                            </p>
                        </ScrollReveal>
                    </div>

                    <div className="lg:w-2/3 flex flex-col gap-16">
                        {/* Pastor 1 */}
                        <ScrollReveal delay={0.2}>
                            <div className="flex flex-col sm:flex-row gap-8 items-start group">
                                <div className="w-full sm:w-48 aspect-square bg-[#f0f0f0] overflow-hidden rounded-[2rem] grayscale group-hover:grayscale-0 transition-all duration-700">
                                    <div className="w-full h-full bg-cover bg-center origin-bottom hover:scale-105 transition-transform duration-[1.5s] ease-out" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2574&auto=format&fit=crop")' }} />
                                </div>
                                <div className="flex-1 flex flex-col justify-center shadow-sm">
                                    <h3 className="text-3xl font-black uppercase tracking-tight mb-2">Pastor Rob Jones</h3>
                                    <span className="text-primary font-bold tracking-widest uppercase text-xs mb-6 block">Senior Pastor</span>
                                    <p className="text-black/60 font-light leading-relaxed">
                                        Pastor Rob Jones is passionate about equipping individuals to live purpose-filled lives through faith, strong family bonds, and wise financial stewardship. With a vision to build a thriving community, Pastor Rob invites you to join Divine Connection Praise Ministry and discover a church where you can connect, grow, and thrive.
                                    </p>
                                </div>
                            </div>
                        </ScrollReveal>

                        {/* Pastor 2 */}
                        <ScrollReveal delay={0.4}>
                            <div className="flex flex-col sm:flex-row gap-8 items-start group">
                                <div className="w-full sm:w-48 aspect-square bg-[#f0f0f0] overflow-hidden rounded-[2rem] grayscale group-hover:grayscale-0 transition-all duration-700">
                                    <div className="w-full h-full bg-cover bg-top origin-bottom hover:scale-105 transition-transform duration-[1.5s] ease-out" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&auto=format&fit=crop&w=2576")' }} />
                                </div>
                                <div className="flex-1 flex flex-col justify-center">
                                    <h3 className="text-3xl font-black uppercase tracking-tight mb-2">Samantha Wiley</h3>
                                    <span className="text-primary font-bold tracking-widest uppercase text-xs mb-6 block">Pastor, Innovation Leader</span>
                                    <p className="text-black/60 font-light leading-relaxed">
                                        Samantha is passionate about exploring new ideas and finding practical ways to leverage them for the global Church, ensuring our community remains forward-thinking and deeply connected.
                                    </p>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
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
