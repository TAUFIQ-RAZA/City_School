"use client"

import { motion } from "framer-motion"
import { School, Plus, Search, MoreVertical, Shield, MapPin, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function SchoolsManagement() {
    const schools = [
        { id: "SCH-123", name: "City Public School", location: "New Delhi, India", students: 1240, status: "active", admin: "Rahul Sharma" },
        { id: "SCH-456", name: "St. Xavier Academy", location: "Mumbai, India", students: 850, status: "active", admin: "Anita Desai" },
        { id: "SCH-789", name: "Global International", location: "Bangalore, India", students: 2100, status: "pending", admin: "James Wilson" },
    ]

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
                        Schools <span className="text-primary italic">Management</span>
                    </h1>
                    <p className="text-muted-foreground font-medium">Oversee and manage all institutional tenants across the platform.</p>
                </div>
                <Button className="font-bold gap-2 shadow-lg shadow-primary/20">
                    <Plus className="h-5 w-5" />
                    Register School
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <StatsCard title="Total Schools" value="48" subValue="+3 this month" icon={<School className="h-5 w-5" />} color="text-blue-500" bg="bg-blue-500/10" />
                <StatsCard title="Active Students" value="12.4k" subValue="+12% growth" icon={<Users className="h-5 w-5" />} color="text-emerald-500" bg="bg-emerald-500/10" />
                <StatsCard title="Active Subscriptions" value="42" subValue="92% retention" icon={<Shield className="h-5 w-5" />} color="text-amber-500" bg="bg-amber-500/10" />
            </div>

            <Card className="border-border/50 shadow-xl overflow-hidden bg-card/50 backdrop-blur-md">
                <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 bg-muted/30">
                    <CardTitle className="text-lg font-bold">All Institutions</CardTitle>
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input placeholder="Search schools..." className="w-full pl-9 pr-4 py-2 bg-background border border-border/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-muted/20">
                                    <th className="px-6 py-4 text-sm font-bold text-muted-foreground uppercase tracking-wider">Institution</th>
                                    <th className="px-6 py-4 text-sm font-bold text-muted-foreground uppercase tracking-wider">Location</th>
                                    <th className="px-6 py-4 text-sm font-bold text-muted-foreground uppercase tracking-wider">Students</th>
                                    <th className="px-6 py-4 text-sm font-bold text-muted-foreground uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-sm font-bold text-muted-foreground uppercase tracking-wider">Admin</th>
                                    <th className="px-6 py-4 text-sm font-bold text-muted-foreground uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/50">
                                {schools.map((school, i) => (
                                    <motion.tr
                                        key={school.id}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="hover:bg-muted/30 transition-colors group"
                                    >
                                        <td className="px-6 py-4 font-bold">
                                            <div className="flex flex-col">
                                                <span>{school.name}</span>
                                                <span className="text-xs text-primary font-mono">{school.id}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-muted-foreground font-medium">
                                            <div className="flex items-center gap-1">
                                                <MapPin className="h-3 w-3" />
                                                {school.location}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-black italic">{school.students}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${school.status === 'active' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-600'
                                                }`}>
                                                {school.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-medium">{school.admin}</td>
                                        <td className="px-6 py-4">
                                            <Button variant="ghost" size="icon" className="group-hover:bg-background">
                                                <MoreVertical className="h-4 w-4" />
                                            </Button>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

function StatsCard({ title, value, subValue, icon, color, bg }: any) {
    return (
        <Card className="border-border/50 shadow-lg hover:shadow-xl transition-all group overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">{title}</p>
                <div className={`p-2 rounded-lg ${bg} ${color}`}>
                    {icon}
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-black tracking-tight">{value}</div>
                <p className="text-xs text-muted-foreground font-bold mt-1">{subValue}</p>
            </CardContent>
        </Card>
    )
}
