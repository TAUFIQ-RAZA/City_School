"use client"

import { useAppStore } from "@/lib/store/useAppStore"
import { motion } from "framer-motion"
import {
    BookOpen,
    Clock,
    Trophy,
    TrendingUp,
    FileText,
    MessageSquare,
    Calendar as CalendarIcon
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function StudentDashboard() {
    const { user } = useAppStore()

    if (!user) return null

    const isSuperAdmin = user.role === 'super-admin'

    const studentStats = [
        { label: "Attendance", value: "94%", icon: <Clock className="h-4 w-4" />, color: "text-blue-500", bg: "bg-blue-500/10" },
        { label: "Average Grade", value: "A-", icon: <TrendingUp className="h-4 w-4" />, color: "text-emerald-500", bg: "bg-emerald-500/10" },
        { label: "Credits", value: "24/30", icon: <Trophy className="h-4 w-4" />, color: "text-amber-500", bg: "bg-amber-500/10" },
        { label: "Courses", value: "6", icon: <BookOpen className="h-4 w-4" />, color: "text-indigo-500", bg: "bg-indigo-500/10" },
    ]

    const adminStats = [
        { label: "Total Schools", value: "48", icon: <TrendingUp className="h-4 w-4" />, color: "text-indigo-500", bg: "bg-indigo-500/10" },
        { label: "Total Students", value: "15.2k", icon: <Clock className="h-4 w-4" />, color: "text-emerald-500", bg: "bg-emerald-500/10" },
        { label: "System Uptime", value: "99.9%", icon: <Trophy className="h-4 w-4" />, color: "text-amber-500", bg: "bg-amber-500/10" },
        { label: "Active Revenue", value: "$124k", icon: <BookOpen className="h-4 w-4" />, color: "text-blue-500", bg: "bg-blue-500/10" },
    ]

    const stats = isSuperAdmin ? adminStats : studentStats

    return (
        <div className="space-y-10 max-w-7xl mx-auto">
            {/* Welcome Section */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col gap-2"
            >
                <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
                    Welcome back, <span className="text-primary italic underline decoration-primary/20 underline-offset-8">{user.name}</span>! 👋
                </h1>
                <p className="text-muted-foreground font-medium">
                    {isSuperAdmin
                        ? "Platform status is healthy. You have 3 school registration requests pending."
                        : "Here's what's happening in your classes today."
                    }
                </p>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-sm hover:shadow-md transition-all group overflow-hidden border-b-4 border-b-primary/10 hover:border-b-primary transition-all">
                            <div className={`absolute top-0 right-0 h-16 w-16 -mr-4 -mt-4 rounded-full transition-transform group-hover:scale-110 ${stat.bg} opacity-20`} />
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{stat.label}</CardTitle>
                                <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                                    {stat.icon}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-black tracking-tight">{stat.value}</div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {/* Dynamic Left Column */}
                <Card className="lg:col-span-2 border-border/50 shadow-sm overflow-hidden bg-card/50 backdrop-blur-md">
                    <CardHeader className="bg-muted/30 border-b border-border/50 px-6 py-4">
                        <CardTitle className="text-lg font-bold flex items-center gap-2">
                            {isSuperAdmin ? (
                                <>
                                    <TrendingUp className="h-5 w-5 text-primary" />
                                    System Growth & Activity
                                </>
                            ) : (
                                <>
                                    <CalendarIcon className="h-5 w-5 text-primary" />
                                    Today&apos;s Schedule
                                </>
                            )}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        {isSuperAdmin ? (
                            <div className="p-8 space-y-6">
                                <ActivityRow school="City Public" action="New School Registered" time="2 hours ago" />
                                <ActivityRow school="Global Int" action="Upgraded to Enterprise" time="5 hours ago" />
                                <ActivityRow school="St. Xavier" action="500 New Users Sync" time="1 day ago" />
                            </div>
                        ) : (
                            <div className="divide-y divide-border/50">
                                <ScheduleItem time="09:00 AM" subject="Advanced Mathematics" room="Room 402" instructor="Dr. Sarah Johnson" />
                                <ScheduleItem time="11:30 AM" subject="Physics Lab" room="Lab 3" instructor="Prof. Alan Smith" />
                                <ScheduleItem time="02:00 PM" subject="World History" room="Hall B" instructor="Ms. Clara Oswald" />
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Right Column */}
                <div className="space-y-8">
                    <Card className="border-border/50 shadow-sm overflow-hidden bg-card/50 backdrop-blur-md">
                        <CardHeader className="bg-muted/30 border-b border-border/50 px-6 py-4">
                            <CardTitle className="text-lg font-bold flex items-center gap-2">
                                <FileText className="h-5 w-5 text-primary" />
                                {isSuperAdmin ? "System Alerts" : "Pending Tasks"}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-4">
                            {isSuperAdmin ? (
                                <>
                                    <AlertItem title="Database backup successful" type="info" />
                                    <AlertItem title="API Latency spike detected" type="warning" />
                                    <AlertItem title="SSL Certificate renewal" type="error" />
                                </>
                            ) : (
                                <>
                                    <TaskItem title="Submit Physics Lab Report" due="Due in 2h" priority="high" />
                                    <TaskItem title="Math Assignment #4" due="Tomorrow" priority="medium" />
                                    <TaskItem title="History Presentation" due="Friday" priority="low" />
                                </>
                            )}
                        </CardContent>
                    </Card>

                    <Card className="border-border/50 shadow-sm bg-primary/[0.03] border-primary/20 hover:bg-primary/[0.05] transition-all">
                        <CardContent className="p-8 text-center space-y-4">
                            <div className="h-14 w-14 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto text-primary rotate-3 transition-transform group-hover:rotate-0">
                                <MessageSquare className="h-8 w-8" />
                            </div>
                            <div className="space-y-1">
                                <h4 className="font-black text-lg">{isSuperAdmin ? "System Support" : "Need Help?"}</h4>
                                <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider underline underline-offset-4 decoration-primary/30">
                                    {isSuperAdmin ? "Platform documentation" : "Connect with your tutor now"}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

function ActivityRow({ school, action, time }: any) {
    return (
        <div className="flex items-center justify-between py-2">
            <div className="flex flex-col">
                <span className="font-bold text-sm tracking-tight">{school}</span>
                <span className="text-xs text-muted-foreground font-medium">{action}</span>
            </div>
            <span className="text-xs font-black text-primary/60">{time}</span>
        </div>
    )
}

function AlertItem({ title, type }: any) {
    const colors = {
        info: "bg-blue-500",
        warning: "bg-amber-500",
        error: "bg-rose-500"
    }
    return (
        <div className="flex items-center gap-3">
            <div className={`h-2 w-2 rounded-full ${colors[type as keyof typeof colors]}`} />
            <span className="text-sm font-bold text-muted-foreground">{title}</span>
        </div>
    )
}

function ScheduleItem({ time, subject, room, instructor }: { time: string, subject: string, room: string, instructor: string }) {
    return (
        <div className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-4">
                <div className="w-20 text-xs font-bold text-muted-foreground">{time}</div>
                <div className="space-y-0.5">
                    <p className="font-bold text-sm tracking-tight">{subject}</p>
                    <p className="text-[10px] uppercase font-black tracking-widest text-muted-foreground/70">{room} • {instructor}</p>
                </div>
            </div>
            <Button variant="outline" size="sm" className="rounded-full h-8 text-[10px] font-bold uppercase tracking-widest shadow-none">Joined</Button>
        </div>
    )
}

function TaskItem({ title, due, priority }: { title: string, due: string, priority: string }) {
    const priorityColor = priority === 'high' ? 'bg-destructive/10 text-destructive' : priority === 'medium' ? 'bg-amber-500/10 text-amber-500' : 'bg-emerald-500/10 text-emerald-500'
    return (
        <div className="flex items-center justify-between group">
            <div className="space-y-1">
                <p className="text-xs font-bold group-hover:text-primary transition-colors">{title}</p>
                <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{due}</p>
            </div>
            <div className={`text-[9px] px-2 py-0.5 rounded-full font-black uppercase tracking-widest ${priorityColor}`}>
                {priority}
            </div>
        </div>
    )
}
