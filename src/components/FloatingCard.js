"use client";

import { motion } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export default function FloatingCard({
    color = "blue",
    rotationClass = "rotate-0", // e.g., "rotate-[12deg]"
    icon: Icon,
    label,
    children,
    className,
    containerClassName,
    delay = 0,
}) {
    const colorStyles = {
        blue: "bg-[#2563eb] text-white shadow-blue-500/30",
        orange: "bg-[#e2671b] text-white shadow-orange-500/30 shadow-xl",
        dark: "bg-[#262635] text-[#fb923c] shadow-black/40 shadow-2xl",
        light: "bg-[#aab1f4] text-slate-800 shadow-indigo-500/20",
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.8,
                delay: delay,
                type: "spring",
                stiffness: 80,
            }}
            className={cn("absolute z-10", containerClassName)}
        >
            <motion.div
                whileHover={{ scale: 1.05, y: -5, transition: { duration: 0.2 } }}
                className={cn(
                    "flex w-max items-center gap-5 rounded-full px-10 py-[1.125rem] shadow-xl backdrop-blur-sm transition-shadow cursor-default",
                    colorStyles[color] || colorStyles.blue,
                    rotationClass,
                    className
                )}
            >
                {/* If an icon component is passed, render it */}
                {Icon && (
                    <div className="flex items-center justify-center">
                        <Icon className="h-6 w-6 stroke-[2]" />
                    </div>
                )}

                {/* Primary Label */}
                {label && <span className="text-xl font-medium tracking-wide">{label}</span>}

                {/* For specific variants like John Doe - Portal */}
                {children}
            </motion.div>
        </motion.div>
    );
}
