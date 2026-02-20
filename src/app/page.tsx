"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ScrollTextReveal } from "@/components/ui/ScrollTextReveal";

const nextStepsContent = [
  { num: "01", title: "Learn", sub: "About Our Church", text: "Discover our vision, our beliefs, and how you can be part of what God is doing here. We are a community built on love, purpose, and grace, and we invite you to explore our story.", link: "/about", img: "https://images.unsplash.com/photo-1543888746-95ce6240228e?q=80&auto=format&fit=crop&w=1200" },
  { num: "02", title: "Worship", sub: "Service Times", text: "Join us this week for powerful worship and biblical teaching that will encourage your faith. Experience the transforming presence of God in a welcoming environment.", link: "/connect", img: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&auto=format&fit=crop&w=1200" },
  { num: "03", title: "Gather", sub: "Events & Groups", text: "Find your community. We believe life is better together. Get involved in our small groups and upcoming events to truly connect.", link: "/events", img: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&auto=format&fit=crop&w=1200" },
  { num: "04", title: "Give", sub: "Sow a Seed", text: "Partner with us in ministry. Your generosity helps us reach more people with the love of Christ. Every seed sown makes an eternal impact.", link: "/giving", img: "https://images.unsplash.com/photo-1600351235129-bd8d1bf685b8?q=80&auto=format&fit=crop&w=1200" },
];

function StickyScrollSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.25) setActiveIndex(0);
    else if (latest < 0.5) setActiveIndex(1);
    else if (latest < 0.75) setActiveIndex(2);
    else setActiveIndex(3);
  });

  return (
    <section ref={containerRef} className="relative bg-[#fafafa] h-[300vh] lg:h-[400vh]">
      <div className="sticky top-0 h-[100svh] w-full flex flex-col lg:flex-row items-center overflow-hidden">

        {/* Left Side: Images */}
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-full relative p-4 lg:p-8">
          <div className="w-full h-full relative overflow-hidden rounded-[2rem] bg-[#0a0a0a] shadow-[0_0_40px_rgba(0,0,0,0.1)]">
            {nextStepsContent.map((item, index) => (
              <div
                key={index}
                className={`absolute inset-0 bg-cover bg-center transition-all duration-[1200ms] ease-[0.16,1,0.3,1] ${activeIndex === index ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
                style={{ backgroundImage: `url(${item.img})` }}
              />
            ))}
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0a0a0a]/80 to-transparent lg:hidden" />
          </div>
        </div>

        {/* Right Side: Text */}
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-full flex flex-col items-center justify-center relative px-6 lg:px-24 bg-[#fafafa]">
          <div className="w-full max-w-2xl relative h-[40vh] lg:h-[60vh] flex items-center">
            {nextStepsContent.map((item, index) => {
              const isActive = activeIndex === index;
              return (
                <div
                  key={index}
                  className={`absolute inset-x-0 transition-all duration-1000 ease-[0.16,1,0.3,1] flex flex-col justify-center ${isActive ? 'opacity-100 translate-y-0 z-10' :
                    activeIndex > index ? 'opacity-0 -translate-y-24 z-0' : 'opacity-0 translate-y-24 z-0'
                    }`}
                >
                  <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 lg:mb-6 block">{item.num} &mdash; {item.title}</span>
                  <h3 className="text-4xl md:text-6xl lg:text-[7vw] font-black uppercase tracking-tighter text-[#0a0a0a] mb-4 lg:mb-6 leading-[0.85]">
                    {item.sub}
                  </h3>
                  <p className="text-base md:text-xl lg:text-2xl font-serif italic text-[#0a0a0a]/60 mb-8 lg:mb-10 max-w-lg leading-relaxed">
                    {item.text}
                  </p>
                  <Link href={item.link} className="inline-flex items-center gap-4 text-xs lg:text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors group">
                    <div className="size-10 lg:size-12 rounded-full border border-[#0a0a0a]/20 group-hover:border-primary flex items-center justify-center transition-colors bg-white">
                      <span className="material-symbols-outlined text-lg lg:text-xl transition-transform group-hover:translate-x-1">arrow_right_alt</span>
                    </div>
                    Explore {item.title}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const faqs = [
    { q: "Gatherings & Worship", a: "Our gatherings are uplifting and welcoming, filled with heartfelt worship and practical biblical teaching. Come as you are." },
    { q: "What should I bring?", a: "Come as you are! You don’t need to bring anything except an open heart and a readiness to connect with God." },
    { q: "Where do my kids go?", a: "We have dedicated, safe, and wildly fun environments for children of all ages during every service." }
  ];

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#fafafa] text-[#0a0a0a] selection:bg-[#0a0a0a] selection:text-[#fafafa]">

      {/* 
        ======================================================================
        01. IMMERSIVE FULLSCREEN HERO
        ======================================================================
      */}
      <section className="relative h-[100svh] min-h-[800px] w-full flex flex-col justify-end pb-24 px-6 lg:px-12 overflow-hidden">
        {/* Background Image Setup */}
        <motion.div
          style={{ y: y1 }}
          className="absolute inset-0 z-0 origin-bottom"
        >
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2673&auto=format&fit=crop")' }}
          />
          {/* Gradient Overlays for Text Legibility */}
          <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </motion.div>

        {/* Content */}
        <div className="relative z-20 w-full max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8 pt-32">

          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="text-white text-6xl md:text-[8vw] lg:text-[10vw] leading-[0.85] font-black uppercase tracking-tighter mb-2">
                Divine
              </h1>
              <h1 className="text-white/90 text-6xl md:text-[8vw] lg:text-[10vw] leading-[0.85] font-serif italic font-light tracking-tight md:ml-[10vw]">
                Connection
              </h1>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start md:items-end gap-6 md:pb-4"
          >
            <p className="text-white/80 max-w-sm text-lg md:text-right font-light leading-relaxed">
              A community built on love, purpose, and grace. Experience the transforming power of God.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/connect" className="group flex items-center gap-4 bg-white text-[#0a0a0a] px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                Plan Your Visit
                <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
              </Link>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 
        ======================================================================
        02. EDITORIAL PURPOSE BLOCK
        ======================================================================
      */}
      <section className="py-24 md:py-48 px-6 lg:px-24 flex justify-center items-center bg-white relative z-20">
        <div className="max-w-6xl mx-auto text-center md:text-left flex flex-col md:flex-row gap-8 lg:gap-24 items-center">
          <ScrollReveal>
            <span className="text-[#0a0a0a]/5 font-black text-8xl md:text-[240px] leading-none tracking-tighter self-start md:-mt-12 hidden md:block">"</span>
          </ScrollReveal>
          <div className="flex flex-col gap-10 md:gap-14 w-full">
            <ScrollTextReveal
              text="Every heart was made to connect, to find purpose and strength in community. At Divine Connection, you are never alone on this journey—you are always welcome here!"
              className="text-3xl md:text-5xl lg:text-[4.5rem] font-serif italic tracking-tight leading-[1.05] text-[#0a0a0a] justify-center md:justify-start"
            />
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#0a0a0a]/60 text-lg md:text-2xl font-light leading-relaxed max-w-2xl"
            >
              Divine Connection Praise Ministry is more than a church; we are a community committed to helping you thrive in faith, family, and finances. Through Christ-centered worship, teachings that apply to real life, and a support system rooted in love, we’re here to help you find purpose and strength for every season.
            </motion.p>
          </div>
        </div>
      </section>

      {/* 
        ======================================================================
        03. STICKY SCROLL REVEAL (NEXT STEPS)
        ======================================================================
      */}
      <StickyScrollSection />

      {/* 
        ======================================================================
        04. CINEMATIC LATEST MESSAGE
        ======================================================================
      */}
      <section className="py-32 px-6 lg:px-12 bg-white relative">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row gap-12 items-end justify-between mb-16">
            <h2 className="text-6xl md:text-8xl lg:text-[10vw] font-black uppercase tracking-tighter leading-[0.8] text-[#0a0a0a]">
              Toxic <br /><span className="text-transparent border-text-black" style={{ WebkitTextStroke: '2px #0a0a0a' }}>Relationships</span>
            </h2>
            <div className="flex items-center gap-6 pb-4">
              <button className="size-20 rounded-full bg-primary text-white flex items-center justify-center hover:scale-105 transition-transform shadow-premium cursor-pointer z-10">
                <span className="material-symbols-outlined text-4xl ml-1">play_arrow</span>
              </button>
              <div className="text-left">
                <span className="block text-xs font-bold uppercase tracking-widest text-primary mb-1">Latest Message</span>
                <p className="font-serif italic text-lg text-black/60">Watch Sermon Online</p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="w-full aspect-video lg:aspect-[21/9] overflow-hidden rounded-[2rem] relative group cursor-pointer shadow-[0_0_40px_rgba(0,0,0,0.05)] border border-black/5">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] ease-out group-hover:scale-105"
              style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1543888746-95ce6240228e?q=80&w=2669&auto=format&fit=crop")' }}
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-700" />
          </div>
        </ScrollReveal>
      </section>

      {/* 
        ======================================================================
        05. PASTOR PROFILE (EDITORIAL SPREAD)
        ======================================================================
      */}
      <section className="bg-[#0a0a0a] text-white py-32 lg:py-48 px-6 lg:px-12 relative overflow-hidden">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">

          <div className="lg:col-span-5 relative z-10">
            <ScrollReveal>
              <div className="w-full aspect-[3/4] overflow-hidden rounded-[2rem] grayscale shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10">
                <div
                  className="w-full h-full bg-cover bg-center hover:scale-105 hover:grayscale-0 transition-all duration-[2s] ease-out"
                  style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2574&auto=format&fit=crop")' }}
                />
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-1" />

          <div className="lg:col-span-6 relative z-10">
            <ScrollReveal>
              <span className="text-primary text-xs font-bold tracking-widest uppercase mb-8 block">Leadership</span>
              <h2 className="text-4xl md:text-6xl font-serif italic font-light mb-12 leading-tight">
                "Equipping individuals to live purpose-filled lives."
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed mb-12 max-w-xl">
                Pastor Rob Jones is passionate about equipping individuals to live purpose-filled lives through faith, strong family bonds, and wise financial stewardship. With a vision to build a thriving community, Pastor Rob invites you to join Divine Connection Praise Ministry.
              </p>
              <div className="flex items-center gap-6">
                <div className="h-px w-16 bg-white/20" />
                <span className="font-bold tracking-widest uppercase text-sm">Pastor Rob Jones</span>
              </div>
            </ScrollReveal>
          </div>

        </div>
        {/* Massive background text */}
        <div className="absolute bottom-0 left-0 translate-y-1/3 whitespace-nowrap opacity-[0.03] select-none pointer-events-none">
          <h2 className="text-[25vw] font-black uppercase tracking-tighter leading-none">LEADERSHIP</h2>
        </div>
      </section>

      {/* 
        ======================================================================
        06. MINIMALIST FAQ
        ======================================================================
      */}
      <section className="py-32 px-6 lg:px-12 bg-[#fafafa]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <ScrollReveal>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] text-[#0a0a0a]">
              What <br /><span className="text-black/30">to expect</span>
            </h2>
          </ScrollReveal>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="border-b border-black/10">
                  <button
                    className="w-full py-8 flex justify-between items-center bg-transparent focus:outline-none group text-left"
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  >
                    <span className="text-2xl font-serif italic text-[#0a0a0a] group-hover:text-primary transition-colors">
                      {faq.q}
                    </span>
                    <span className={`material-symbols-outlined transition-transform duration-500 bg-white size-10 rounded-full flex items-center justify-center border border-black/10 ${openFaq === index ? 'rotate-180 bg-primary text-white' : ''}`}>
                      expand_more
                    </span>
                  </button>
                  <div className={`overflow-hidden transition-all duration-500 ease-[0.16,1,0.3,1] ${openFaq === index ? 'max-h-40 pb-8 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="text-black/60 leading-relaxed font-light text-lg">{faq.a}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 
        ======================================================================
        07. FINAL CTA
        ======================================================================
      */}
      <section className="bg-primary text-white py-32 lg:py-48 px-6 lg:px-12 relative overflow-hidden flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2673&auto=format&fit=crop')] bg-cover bg-center blend-overlay" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/20 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-8">
          <ScrollReveal>
            <h2 className="text-5xl md:text-7xl lg:text-[8vw] font-black uppercase tracking-tighter leading-[0.85]">
              Join Us <br /><span className="font-serif italic font-light tracking-tight text-white/90">At Church</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-xl md:text-2xl font-light text-white/80 max-w-xl mx-auto leading-relaxed">
              Experience God's presence at church this Sunday. Bring your family and friends.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <Link href="/connect" className="group mt-8 flex items-center gap-4 bg-white text-[#0a0a0a] px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.4)]">
              Plan Your Visit
              <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
            </Link>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}
