"use client"

import { motion } from "framer-motion"
import { Users, UserPlus, Search, Shield, Mail, Calendar, MoreVertical, BadgeCheck } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function UsersManagement() {
    const users = [
        { id: "1", name: "Zaid Khan", email: "zaid@cityschool.com", role: "super-admin", school: "HQ", joined: "Jan 2024" },
        { id: "2", name: "Maria Garcia", email: "maria@stxavier.edu", role: "ADMIN", school: "St. Xavier", joined: "Feb 2024" },
        { id: "3", name: "David Chen", email: "david.c@global.edu", role: "TEACHER", school: "Global Int", joined: "Mar 2024" },
        { id: "4", name: "Sarah Smith", email: "sarah.s@citypublic.com", role: "STUDENT", school: "City Public", joined: "Mar 2024" },
    ]

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
                        Global <span className="text-primary italic">Users</span>
                    </h1>
                    <p className="text-muted-foreground font-medium">Manage all platform users across institutions.</p>
                </div>
                <Button className="font-bold gap-2 shadow-lg shadow-primary/20">
                    <UserPlus className="h-5 w-5" />
                    Add Global User
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-4">
                <CountCard label="Super Admins" value="12" icon={<Shield className="h-4 w-4" />} color="text-indigo-500" />
                <CountCard label="School Admins" value="84" icon={<BadgeCheck className="h-4 w-4" />} color="text-amber-500" />
                <CountCard label="Teachers" value="820" icon={<Users className="h-4 w-4" />} color="text-emerald-500" />
                <CountCard label="Total Students" value="15.2k" icon={<Users className="h-4 w-4" />} color="text-blue-500" />
            </div>

            <Card className="border-border/50 shadow-xl overflow-hidden bg-card/50 backdrop-blur-md">
                <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 bg-muted/30">
                    <CardTitle className="text-lg font-bold">User Directory</CardTitle>
                    <div className="relative w-64 lg:w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input placeholder="Search users, emails, schools..." className="w-full pl-9 pr-4 py-2 bg-background border border-border/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-muted/20">
                                    <th className="px-6 py-4 text-sm font-bold text-muted-foreground uppercase tracking-wider">User</th>
                                    <th className="px-6 py-4 text-sm font-bold text-muted-foreground uppercase tracking-wider">School</th>
                                    <th className="px-6 py-4 text-sm font-bold text-muted-foreground uppercase tracking-wider">Role</th>
                                    <th className="px-6 py-4 text-sm font-bold text-muted-foreground uppercase tracking-wider">Joined</th>
                                    <th className="px-6 py-4 text-sm font-bold text-muted-foreground uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/50">
                                {users.map((user, i) => (
                                    <motion.tr
                                        key={user.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="hover:bg-muted/30 transition-colors group"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-10 w-10 border-2 border-primary/10">
                                                    <AvatarFallback className="bg-primary/5 text-primary font-bold">
                                                        {user.name[0]}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className="flex flex-col">
                                                    <span className="font-bold">{user.name}</span>
                                                    <span className="text-[10px] text-muted-foreground font-medium flex items-center gap-1">
                                                        <Mail className="h-3 w-3" />
                                                        {user.email}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-bold text-primary italic">
                                            {user.school}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-tight ${user.role === 'super-admin'
                                                    ? 'bg-indigo-500/10 text-indigo-600'
                                                    : 'bg-muted text-muted-foreground'
                                                }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-muted-foreground font-medium">
                                            <div className="flex items-center gap-1">
                                                <Calendar className="h-3 w-3" />
                                                {user.joined}
                                            </div>
                                        </td>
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

function CountCard({ label, value, icon, color }: any) {
    return (
        <Card className="border-border/50 shadow-sm hover:shadow-md transition-all">
            <CardContent className="p-4 flex items-center justify-between">
                <div>
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">{label}</p>
                    <p className="text-xl font-black mt-0.5">{value}</p>
                </div>
                <div className={`p-2 rounded-lg bg-muted ${color}`}>
                    {icon}
                </div>
            </CardContent>
        </Card>
    )
}
