"use client"

import { useState, useEffect, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    User,
    Mail,
    Lock,
    Shield,
    BadgeCheck,
    AlertCircle,
    Save,
    KeyRound,
    CheckCircle2,
    Eye,
    EyeOff
} from "lucide-react"
import { useAppStore } from "@/lib/store/useAppStore"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import apiClient from "@/utils/api-client"
import { getPasswordStrength, cn } from "@/lib/utils"

export default function AdminProfile() {
    const { user, setUser } = useAppStore()
    const [isLoading, setIsLoading] = useState(false)
    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false
    })
    const [details, setDetails] = useState({
        name: user?.name || "",
        email: user?.email || ""
    })

    const [passwords, setPasswords] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    })

    const strength = useMemo(() => getPasswordStrength(passwords.newPassword), [passwords.newPassword])

    const handleUpdateDetails = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        try {
            const res = await apiClient.put("/auth/updatedetails", details)
            setUser({ ...user!, ...details })
            toast.success("Details updated successfully")
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Failed to update details")
        } finally {
            setIsLoading(false)
        }
    }

    const handleUpdatePassword = async (e: React.FormEvent) => {
        e.preventDefault()
        if (passwords.newPassword !== passwords.confirmPassword) {
            return toast.error("Passwords do not match")
        }
        if (strength < 3) {
            return toast.error("Please use a stronger password")
        }

        setIsLoading(true)
        try {
            await apiClient.put("/auth/updatepassword", {
                currentPassword: passwords.currentPassword,
                newPassword: passwords.newPassword
            })
            setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" })
            toast.success("Password updated successfully")
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Failed to update password")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div className="flex flex-col gap-2">
                <h1 className="text-4xl font-black tracking-tight flex items-center gap-3">
                    Account <span className="text-primary italic">Settings</span>
                </h1>
                <p className="text-muted-foreground font-medium underline decoration-primary/20 underline-offset-4"> Manage your administrative profile and security credentials.</p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                {/* Personal Details Card */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                    <Card className="border-border/50 shadow-xl overflow-hidden bg-card/50 backdrop-blur-md">
                        <CardHeader className="bg-primary/[0.03] border-b border-border/50">
                            <CardTitle className="text-xl font-bold flex items-center gap-2">
                                <User className="h-5 w-5 text-primary" />
                                Personal Details
                            </CardTitle>
                            <CardDescription>Update your public information.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-6">
                            <form onSubmit={handleUpdateDetails} className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Full Name</Label>
                                    <div className="relative group">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        <Input
                                            id="name"
                                            value={details.name}
                                            onChange={(e) => setDetails({ ...details, name: e.target.value })}
                                            className="pl-10 h-12 bg-muted/30 border-border/50 rounded-xl focus:ring-2 focus:ring-primary/10"
                                            placeholder="John Doe"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Email Address</Label>
                                    <div className="relative group">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        <Input
                                            id="email"
                                            type="email"
                                            value={details.email}
                                            onChange={(e) => setDetails({ ...details, email: e.target.value })}
                                            className="pl-10 h-12 bg-muted/30 border-border/50 rounded-xl focus:ring-2 focus:ring-primary/10"
                                            placeholder="admin@cityschool.com"
                                            required
                                        />
                                    </div>
                                </div>
                                <Button disabled={isLoading} className="w-full h-12 font-bold gap-2 shadow-lg shadow-primary/20 group">
                                    <Save className="h-5 w-5 group-hover:scale-110 transition-transform" />
                                    {isLoading ? "Saving..." : "Save Changes"}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Security Card */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <Card className="border-border/50 shadow-xl overflow-hidden bg-card/50 backdrop-blur-md">
                        <CardHeader className="bg-rose-500/[0.03] border-b border-border/50">
                            <CardTitle className="text-xl font-bold flex items-center gap-2">
                                <Shield className="h-5 w-5 text-rose-500" />
                                Security Credentials
                            </CardTitle>
                            <CardDescription>Update your account password.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-6">
                            <form onSubmit={handleUpdatePassword} className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="current" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Current Password</Label>
                                    <div className="relative group">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        <Input
                                            id="current"
                                            type={showPasswords.current ? "text" : "password"}
                                            value={passwords.currentPassword}
                                            onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                                            className="pl-10 h-12 bg-muted/30 border-border/50 rounded-xl pr-12"
                                            required
                                        />
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 px-0 hover:bg-primary/10 rounded-lg text-muted-foreground hover:text-primary transition-colors"
                                            onClick={() => setShowPasswords({ ...showPasswords, current: !showPasswords.current })}
                                        >
                                            {showPasswords.current ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </Button>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="new" className="text-xs font-black uppercase tracking-widest text-muted-foreground">New Password</Label>
                                    <div className="relative group">
                                        <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        <Input
                                            id="new"
                                            type={showPasswords.new ? "text" : "password"}
                                            value={passwords.newPassword}
                                            onChange={(e) => {
                                                setPasswords({ ...passwords, newPassword: e.target.value })
                                            }}
                                            className="pl-10 h-12 bg-muted/30 border-border/50 rounded-xl pr-12"
                                            required
                                        />
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 px-0 hover:bg-primary/10 rounded-lg text-muted-foreground hover:text-primary transition-colors"
                                            onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })}
                                        >
                                            {showPasswords.new ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </Button>
                                    </div>

                                    {/* Strength Indicator */}
                                    <AnimatePresence>
                                        {passwords.newPassword && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="space-y-2 pt-2"
                                            >
                                                <div className="flex gap-1 h-1.5">
                                                    {[...Array(4)].map((_, i) => (
                                                        <div
                                                            key={i}
                                                            className={`flex-1 rounded-full transition-all duration-500 ${i < strength
                                                                ? strength === 1 ? "bg-rose-500"
                                                                    : strength === 2 ? "bg-amber-500"
                                                                        : strength === 3 ? "bg-blue-500"
                                                                            : "bg-emerald-500"
                                                                : "bg-muted"
                                                                }`}
                                                        />
                                                    ))}
                                                </div>
                                                <p className="text-[10px] font-black uppercase tracking-tighter flex items-center gap-1.5">
                                                    {strength === 0 && <span className="text-muted-foreground">Too Short</span>}
                                                    {strength === 1 && <span className="text-rose-500">Very Weak</span>}
                                                    {strength === 2 && <span className="text-amber-500">Weak</span>}
                                                    {strength === 3 && <span className="text-blue-500 font-bold italic">Strong - Almost there</span>}
                                                    {strength === 4 && <span className="text-emerald-500 font-black italic flex items-center gap-1"><BadgeCheck className="h-3 w-3" /> Secure - Perfect!</span>}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="confirm" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Confirm New Password</Label>
                                    <div className="relative group">
                                        <CheckCircle2 className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors ${passwords.confirmPassword && passwords.newPassword === passwords.confirmPassword ? "text-emerald-500" : "text-muted-foreground"
                                            }`} />
                                        <Input
                                            id="confirm"
                                            type={showPasswords.confirm ? "text" : "password"}
                                            value={passwords.confirmPassword}
                                            onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                                            className="pl-10 h-12 bg-muted/30 border-border/50 rounded-xl pr-12"
                                            required
                                        />
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 px-0 hover:bg-primary/10 rounded-lg text-muted-foreground hover:text-primary transition-colors"
                                            onClick={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })}
                                        >
                                            {showPasswords.confirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </Button>
                                    </div>
                                </div>

                                <Button disabled={isLoading || !!(passwords.newPassword && strength < 3)} className="w-full h-12 font-bold gap-2 shadow-lg shadow-rose-500/10 hover:shadow-rose-500/20 transition-all bg-foreground text-background hover:bg-foreground/90">
                                    <Shield className="h-5 w-5" />
                                    {isLoading ? "Updating..." : "Update Credentials"}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    )
}
