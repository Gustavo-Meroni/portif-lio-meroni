"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface InteractiveHeadingProps {
    text: string;
    className?: string;
}

export function InteractiveHeading({ text, className }: InteractiveHeadingProps) {
    const characters = text.split("");

    return (
        <div className={cn("overflow-hidden flex flex-wrap justify-center", className)}>
            {characters.map((char, index) => (
                <motion.span
                    key={index}
                    initial={{ y: 0 }}
                    whileHover={{
                        y: -20,
                        color: "#a855f7", // Purple-500 equivalent
                        textShadow: "0 0 8px rgba(168, 85, 247, 0.5)",
                        transition: { duration: 0.2 },
                    }}
                    className="relative block cursor-default text-7xl font-bold tracking-tighter md:text-9xl transition-colors duration-300"
                >
                    {char === " " ? "\u00A0" : char}
                    <motion.span
                        className="absolute left-0 top-full text-zinc-500 opacity-50 blur-[2px]"
                        aria-hidden="true"
                    >
                        {char === " " ? "\u00A0" : char}
                    </motion.span>
                </motion.span>
            ))}
        </div>
    );
}
