"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ScrollTextRevealProps {
    text: string;
    className?: string;
}

export function ScrollTextReveal({ text, className = "" }: ScrollTextRevealProps) {
    const containerRef = useRef<HTMLParagraphElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 85%", "end 60%"]
    });

    const words = text.split(" ");

    return (
        <p ref={containerRef} className={`flex flex-wrap ${className}`}>
            {words.map((word, i) => {
                const start = i / words.length;
                const end = start + (1 / words.length);

                return (
                    <Word key={i} progress={scrollYProgress} range={[start, end]}>
                        {word}
                    </Word>
                );
            })}
        </p>
    );
}

const Word = ({
    children,
    progress,
    range
}: {
    children: string;
    progress: any;
    range: [number, number];
}) => {
    const opacity = useTransform(progress, range, [0.15, 1]);

    return (
        <span className="relative mr-[0.25em] mt-[0.1em]">
            <span className="absolute opacity-0">{children}</span>
            <motion.span style={{ opacity }}>
                {children}
            </motion.span>
        </span>
    );
};
