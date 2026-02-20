"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps
    extends Omit<HTMLMotionProps<"button">, "ref"> {
    children: React.ReactNode;
    className?: string;
    variant?: "primary" | "outline" | "ghost";
}

export function MagneticButton({
    children,
    className,
    variant = "primary",
    ...props
}: MagneticButtonProps) {
    const ref = useRef<HTMLButtonElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        const { clientX, clientY } = e;
        const boundingRect = ref.current?.getBoundingClientRect();
        if (boundingRect) {
            const { width, height, left, top } = boundingRect;
            const x = clientX - (left + width / 2);
            const y = clientY - (top + height / 2);
            setPosition({ x, y });
        }
    };

    const reset = () => {
        setPosition({ x: 0, y: 0 });
    };

    const baseStyles =
        "relative inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";

    const variants = {
        primary:
            "text-white shadow-md rounded-full px-8 py-4 btn-gradient",
        outline:
            "border-2 border-primary text-primary hover:bg-primary/10 rounded-full px-8 py-4",
        ghost: "hover:bg-accent hover:text-accent-foreground rounded-md px-4 py-2",
    };

    return (
        <motion.button
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={reset}
            animate={{ x: position.x * 0.1, y: position.y * 0.1 }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            <motion.span
                animate={{ x: position.x * 0.05, y: position.y * 0.05 }}
                transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
                className="flex items-center gap-2 relative z-10"
            >
                {children}
            </motion.span>
        </motion.button>
    );
}
