"use client"

import { motion } from "framer-motion"
import { GraduationCap, ShieldCheck, Users, BarChart3, Star, Zap, Globe, Target } from "lucide-react"

const highlights = [
    {
        icon: <Globe className="h-5 w-5" />,
        text: "Global Education Standards"
    },
    {
        icon: <Zap className="h-5 w-5" />,
        text: "Lightning Fast Management"
    },
    {
        icon: <Target className="h-5 w-5" />,
        text: "Precision Student Tracking"
    }
]

export function AuthFeatureShowcase() {
    return (
        <div className="relative hidden lg:flex h-full w-full flex-col items-center justify-center overflow-hidden bg-muted/30 p-16">
            {/* Premium Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />
                <div className="absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-secondary/5 blur-[120px]" />
                <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />
            </div>

            <div className="relative z-10 w-full max-w-2xl space-y-12">
                {/* Header Marketing Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold border border-primary/20">
                        <Star className="h-4 w-4 fill-current" />
                        <span>The #1 School Management Platform</span>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-5xl font-black tracking-tighter text-foreground leading-[1.1]">
                            Management Built for <br />
                            <span className="text-primary italic">World-Class</span> Institutions.
                        </h2>
                        <p className="text-xl text-muted-foreground leading-relaxed font-medium max-w-lg">
                            Empower your staff, students, and parents with an integrated environment designed for the future of education.
                        </p>
                    </div>
                </motion.div>

                {/* Highlight Grid */}
                <div className="grid grid-cols-1 gap-4">
                    {highlights.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
                            className="flex items-center gap-4 p-4 rounded-2xl bg-background border border-border/50 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                {item.icon}
                            </div>
                            <span className="font-semibold text-foreground/80">{item.text}</span>
                        </motion.div>
                    ))}
                </div>

                {/* Feature Cards Showcase */}
                <div className="grid grid-cols-2 gap-6 pb-8">
                    <MarketingCard
                        icon={<ShieldCheck className="h-6 w-6" />}
                        title="Secure"
                        desc="Bank-level data encryption"
                        delay={0.6}
                    />
                    <MarketingCard
                        icon={<BarChart3 className="h-6 w-6" />}
                        title="Analytics"
                        desc="Real-time performance metrics"
                        delay={0.7}
                    />
                </div>

                {/* Trust Section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="flex items-center gap-4 pt-10 border-t border-border"
                >
                    <div className="flex -space-x-3">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="h-12 w-12 rounded-full border-4 border-background bg-muted flex items-center justify-center overflow-hidden">
                                <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="User" />
                            </div>
                        ))}
                    </div>
                    <div>
                        <p className="text-sm font-bold text-foreground">50,000+ Students enrolled today</p>
                        <p className="text-xs text-muted-foreground font-medium">Across 500+ premium schools worldwide</p>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

function MarketingCard({ icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay }}
            className="p-5 rounded-2xl bg-background/50 backdrop-blur-md border border-border/50 space-y-3"
        >
            <div className="text-primary">{icon}</div>
            <div className="space-y-1">
                <h4 className="font-bold text-sm tracking-tight">{title}</h4>
                <p className="text-[11px] text-muted-foreground leading-tight font-medium">{desc}</p>
            </div>
        </motion.div>
    )
}
