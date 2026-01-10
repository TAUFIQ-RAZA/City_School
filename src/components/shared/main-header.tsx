"use client"

import Link from "next/link"
import { GraduationCap, Home, LayoutDashboard } from "lucide-react"
import { ModeToggle } from "./mode-toggle"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"
import { useAppStore } from "@/lib/store/useAppStore"

export function MainHeader() {
    const pathname = usePathname()
    const { user } = useAppStore()

    // Hide header entirely on dashboard routes to avoid duplication
    // Check for pattern like /SCH-123 or similar tenant IDs
    const isDashboard = pathname.split('/').length > 1 && pathname !== '/' && !['login', 'register', 'features'].includes(pathname.split('/')[1])

    if (isDashboard) return null

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="p-2 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                        <GraduationCap className="h-6 w-6 text-primary" />
                    </div>
                    <span className="font-bold text-xl tracking-tight hidden sm:inline-block">City School</span>
                </Link>

                <nav className="flex items-center gap-4 md:gap-6">
                    <Button variant="ghost" size="sm" asChild className="hidden sm:flex text-muted-foreground hover:text-primary transition-colors">
                        <Link href="/" className="flex items-center gap-2">
                            <Home className="h-4 w-4" />
                            Home
                        </Link>
                    </Button>
                    <Button variant="ghost" size="sm" asChild className="hidden sm:flex text-muted-foreground hover:text-primary transition-colors">
                        <Link href="/#features">Features</Link>
                    </Button>
                    <div className="h-6 w-[1px] bg-border/50 hidden sm:block" />
                    <ModeToggle />
                    <div className="flex items-center gap-2">
                        {user ? (
                            <Button size="sm" asChild className="shadow-lg shadow-primary/10 font-semibold gap-2">
                                <Link href={`/${user.tenantId}`}>
                                    <LayoutDashboard className="h-4 w-4" />
                                    Dashboard
                                </Link>
                            </Button>
                        ) : (
                            <>
                                <Button variant="ghost" size="sm" asChild>
                                    <Link href="/login">Sign In</Link>
                                </Button>
                                <Button size="sm" asChild className="shadow-lg shadow-primary/10 font-semibold">
                                    <Link href="/register">Get Started</Link>
                                </Button>
                            </>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    )
}
