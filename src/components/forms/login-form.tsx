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
import { Loader2, Lock, Eye, EyeOff } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { toast } from "sonner"
import { loginSchema } from "@/types/schemas"
import apiClient from "@/utils/api-client"
import { useRouter } from "next/navigation"
import { useAppStore } from "@/lib/store/useAppStore"
import { jwtDecode } from "jwt-decode"

export function LoginForm() {
    const [isLoading, setIsLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const router = useRouter()
    const { user, setUser } = useAppStore()

    useEffect(() => {
        if (user?.tenantId) {
            router.push(`/${user.tenantId}`)
        }
    }, [user, router])

    const form = useForm<z.infer<typeof loginSchema>>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    async function onSubmit(values: z.infer<typeof loginSchema>) {
        setIsLoading(true)
        try {
            const response = await apiClient.post("/auth/login", values)

            if (response.data.success) {
                const token = response.data.token
                const decoded: any = jwtDecode(token)

                // Update global state
                setUser({
                    id: decoded.id,
                    name: decoded.name,
                    email: values.email,
                    role: decoded.role,
                    tenantId: decoded.tenantId
                })

                toast.success("Welcome back! Loading your dashboard...")

                // Redirect to tenant-specific dashboard
                router.push(`/${decoded.tenantId}`)
            }
        } catch (error: any) {
            const message = error.response?.data?.error || "Invalid email or password."
            toast.error(message)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="w-full max-w-md mx-auto space-y-8 p-8 rounded-3xl border border-border/50 shadow-2xl bg-card/50 backdrop-blur-sm">
            <div className="flex flex-col items-center space-y-2 text-center">
                <div className="p-3 bg-primary/10 rounded-2xl">
                    <Lock className="h-10 w-10 text-primary" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight">Welcome Back</h1>
                <p className="text-muted-foreground">Please sign in to your student dashboard</p>
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email Address</FormLabel>
                                <FormControl>
                                    <Input placeholder="name@example.com" className="h-12 rounded-xl" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex items-center justify-between">
                                    <FormLabel>Password</FormLabel>
                                    <Link href="#" className="text-xs text-primary hover:underline underline-offset-4">
                                        Forgot password?
                                    </Link>
                                </div>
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
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit" className="w-full h-12 rounded-xl text-base font-semibold shadow-lg shadow-primary/20" disabled={isLoading}>
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Signing in...
                            </>
                        ) : (
                            "Sign In"
                        )}
                    </Button>
                </form>
            </Form>

            <div className="text-center text-sm pt-4 border-t border-border/50">
                <p className="text-muted-foreground">
                    Don&apos;t have an account?{" "}
                    <Link href="/register" className="text-primary font-semibold hover:underline">
                        Register as student
                    </Link>
                </p>
            </div>
        </div>
    )
}
