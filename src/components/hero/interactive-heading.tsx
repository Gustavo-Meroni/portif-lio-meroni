"use client";

import { motion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

export function InteractiveHeading({ className }: { className?: string }) {
    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3,
            },
        },
    };

    const item: Variants = {
        hidden: { y: 40, opacity: 0 },
        show: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: [0.2, 0.65, 0.3, 0.9], // Custom easing for smooth entry
            },
        },
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className={cn("flex flex-col items-center justify-center text-center select-none", className)}
        >
            <div className="overflow-visible">
                <motion.h1
                    variants={item}
                    className="cursor-default text-6xl font-bold tracking-tighter text-foreground sm:text-7xl md:text-8xl lg:text-9xl transition-all duration-300"
                    whileHover={{
                        textShadow: "0 0 40px hsla(var(--accent), 0.6)",
                        scale: 1.02,
                    }}
                >
                    Creative Developer
                </motion.h1>
            </div>
            <div className="overflow-visible">
                <motion.h1
                    variants={item}
                    className="cursor-default text-6xl font-bold tracking-tighter text-zinc-600 sm:text-7xl md:text-8xl lg:text-9xl transition-all duration-300"
                    whileHover={{
                        color: "hsla(var(--accent))",
                        textShadow: "0 0 40px hsla(var(--accent), 0.4)",
                        scale: 1.02,
                    }}
                >
                    Digital Lab
                </motion.h1>
            </div>
        </motion.div>
    );
}
