import React from 'react';
import { motion } from 'framer-motion';

const TECH_STACK = [
    { name: "React", emoji: "⚛️" },
    { name: "TypeScript", emoji: "🔷" },
    { name: "Node.js", emoji: "🟢" },
    { name: "Firebase", emoji: "🔥" },
    { name: "Supabase", emoji: "🗄️" },
    { name: "Git", emoji: "🐙" },
];

const Badge = ({ name, emoji }: { name: string; emoji: string }) => (
    <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-5 py-2.5 shadow-sm select-none whitespace-nowrap">
        <span className="text-lg">{emoji}</span>
        <span className="font-bold text-slate-700 text-sm uppercase tracking-widest">{name}</span>
    </div>
);

const TechStack: React.FC = () => {
    return (
        <div className="py-10 bg-slate-50 border-y border-slate-200 overflow-hidden relative">
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 to-transparent z-10" />

            {/* Single horizontal scrolling row */}
            <div className="flex">
                <motion.div
                    className="flex gap-4 whitespace-nowrap"
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
                >
                    {[...TECH_STACK, ...TECH_STACK, ...TECH_STACK].map((tech, i) => (
                        <Badge key={i} name={tech.name} emoji={tech.emoji} />
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default TechStack;
