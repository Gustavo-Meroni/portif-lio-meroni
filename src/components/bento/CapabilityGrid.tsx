"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CapabilityGridProps {
    className?: string;
}

export function CapabilityGrid({ className }: CapabilityGridProps) {
    return (
        <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-6xl mx-auto p-4", className)}>
            <motion.div
                className="col-span-1 md:col-span-2 row-span-2 h-[300px] bg-zinc-900/50 border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-white/10 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <h3 className="text-xl font-medium text-zinc-100 relative z-10">AI Architecture</h3>
                <p className="text-zinc-500 mt-2 text-sm relative z-10 max-w-sm">
                    Integrating Large Language Models with structured UI components for generative experiences.
                </p>
                {/* Abstract visual for AI */}
                <div className="absolute right-0 bottom-0 w-32 h-32 bg-purple-500/20 blur-[80px]" />
            </motion.div>

            <motion.div
                className="col-span-1 h-[300px] bg-zinc-900/50 border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-white/10 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <h3 className="text-xl font-medium text-zinc-100 relative z-10">Performance</h3>
                <p className="text-zinc-500 mt-2 text-sm relative z-10">
                    Optimizing Core Web Vitals and render cycles.
                </p>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 border-4 border-zinc-800 rounded-full flex items-center justify-center">
                        <span className="text-2xl font-bold text-green-500">100</span>
                    </div>
                </div>
            </motion.div>

            <motion.div
                className="col-span-1 md:col-span-3 h-[200px] bg-zinc-900/50 border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-white/10 transition-colors flex items-center justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <h3 className="text-2xl font-light text-zinc-400">Design System & Component Labs</h3>
            </motion.div>
        </div>
    );
}
