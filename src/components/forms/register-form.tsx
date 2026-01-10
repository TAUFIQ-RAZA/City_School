"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { GraduationCap, Loader2, Eye, EyeOff, Shield, BadgeCheck } from "lucide-react"
import Link from "next/link"
import { useState, useMemo } from "react"
import { toast } from "sonner"
import { studentRegisterSchema } from "@/types/schemas"
import apiClient from "@/utils/api-client"
import { useRouter } from "next/navigation"
import { cn, getPasswordStrength } from "@/lib/utils"
import { AnimatePresence, motion } from "framer-motion"

export function RegisterForm() {
    const [isLoading, setIsLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const router = useRouter()

    const form = useForm<z.infer<typeof studentRegisterSchema>>({
        resolver: zodResolver(studentRegisterSchema),
        defaultValues: {
            name: "",
            email: "",
            schoolCode: "",
            password: "",
            confirmPassword: "",
        },
    })

    const password = form.watch("password")
    const strength = useMemo(() => getPasswordStrength(password), [password])

    async function onSubmit(values: z.infer<typeof studentRegisterSchema>) {
        setIsLoading(true)
        try {
            // Map frontend student registration specifically to backend User creation
            const response = await apiClient.post("/auth/register", {
                name: values.name,
                email: values.email,
                password: values.password,
                role: "student", // Explicitly student as requested
                tenantId: values.schoolCode // Use schoolCode as tenantId
            });

            if (response.data.success) {
                toast.success("Welcome aboard! Please sign in with your new account.")
                router.push("/login")
            }
        } catch (error: any) {
            const message = error.response?.data?.error || "Registration failed. Please try again."
            toast.error(message)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="w-full max-w-md mx-auto space-y-8 p-8 rounded-3xl border border-border/50 shadow-2xl bg-card/50 backdrop-blur-sm">
            <div className="flex flex-col items-center space-y-2 text-center">
                <div className="p-3 bg-primary/10 rounded-2xl">
                    <GraduationCap className="h-10 w-10 text-primary" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight">Join Your School</h1>
                <p className="text-muted-foreground">Enter your details to create a student account</p>
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="John Doe" className="h-12 rounded-xl" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email Address</FormLabel>
                                <FormControl>
                                    <Input placeholder="john@example.com" className="h-12 rounded-xl" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="schoolCode"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>School Code</FormLabel>
                                <FormControl>
                                    <Input placeholder="SCH-1234" className="h-12 rounded-xl" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="space-y-4">
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                        <div className="relative group">
                                            <Input
                                                type={showPassword ? "text" : "password"}
                                                placeholder="••••••••"
                                                className="h-12 rounded-xl pr-12 transition-all focus:ring-2 focus:ring-primary/20"
                                                {...field}
                                            />
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 px-0 hover:bg-primary/10 rounded-lg text-muted-foreground hover:text-primary transition-colors"
                                                onClick={() => setShowPassword(!showPassword)}
                                            >
                                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                <span className="sr-only">{showPassword ? "Hide password" : "Show password"}</span>
                                            </Button>
                                        </div>
                                    </FormControl>

                                    {/* Strength Indicator */}
                                    <AnimatePresence>
                                        {password && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="space-y-1.5 pt-1"
                                            >
                                                <div className="flex gap-1 h-1.5">
                                                    {[...Array(4)].map((_, i) => (
                                                        <div
                                                            key={i}
                                                            className={cn(
                                                                "flex-1 rounded-full transition-all duration-500",
                                                                i < strength
                                                                    ? strength === 1 ? "bg-rose-500"
                                                                        : strength === 2 ? "bg-amber-500"
                                                                            : strength === 3 ? "bg-blue-500"
                                                                                : "bg-emerald-500"
                                                                    : "bg-muted"
                                                            )}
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
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="confirmPassword"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Confirm Password</FormLabel>
                                    <FormControl>
                                        <div className="relative group">
                                            <Input
                                                type={showConfirmPassword ? "text" : "password"}
                                                placeholder="••••••••"
                                                className="h-12 rounded-xl pr-12 transition-all focus:ring-2 focus:ring-primary/20"
                                                {...field}
                                            />
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 px-0 hover:bg-primary/10 rounded-lg text-muted-foreground hover:text-primary transition-colors"
                                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            >
                                                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                <span className="sr-only">{showConfirmPassword ? "Hide password" : "Show password"}</span>
                                            </Button>
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <Button
                        type="submit"
                        className="w-full h-12 rounded-xl text-base font-semibold shadow-lg shadow-primary/20 group"
                        disabled={isLoading || (password.length > 0 && strength < 3)}
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Registering...
                            </>
                        ) : (
                            <span className="flex items-center gap-2">
                                <Shield className="h-5 w-5 group-hover:scale-110 transition-transform" />
                                Create Student Account
                            </span>
                        )}
                    </Button>
                </form>
            </Form>

            <div className="text-center text-sm pt-4 border-t border-border/50">
                <p className="text-muted-foreground">
                    Already have an account?{" "}
                    <Link href="/login" className="text-primary font-semibold hover:underline">
                        Sign In
                    </Link>
                </p>
            </div>
        </div>
    )
}
