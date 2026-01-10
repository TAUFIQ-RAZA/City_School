"use client"

import { useAppStore } from "@/lib/store/useAppStore"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import {
    LayoutDashboard,
    Users,
    BookOpen,
    Calendar,
    Settings,
    LogOut,
    Bell,
    Search,
    User as UserIcon,
    Menu,
    GraduationCap,
    School
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/shared/mode-toggle"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetDescription,
} from "@/components/ui/sheet"
import * as VisuallyHidden from "@radix-ui/react-visually-hidden"
import apiClient from "@/utils/api-client"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const { user, hydrated, logout: clearStore } = useAppStore()
    const router = useRouter()

    useEffect(() => {
        // Only redirect after Zustand has hydrated from localStorage
        if (hydrated && !user) {
            router.push("/login")
        }
    }, [user, hydrated, router])

    // Show nothing while hydrating to prevent flash
    if (!hydrated || !user) return null

    const handleLogout = async () => {
        try {
            await apiClient.get("/auth/logout")
        } catch (error) {
            console.error("Logout failed:", error)
        } finally {
            clearStore()
            router.push("/login")
        }
    }

    const getSidebarLinks = () => {
        const baseLinks = [
            { icon: <LayoutDashboard className="h-5 w-5" />, label: "Overview", href: `/${user.tenantId}` },
        ]

        if (user.role === 'super-admin') {
            return [
                ...baseLinks,
                { icon: <School className="h-5 w-5" />, label: "Schools", href: "/admin/schools" },
                { icon: <Users className="h-5 w-5" />, label: "Global Users", href: "/admin/users" },
                { icon: <UserIcon className="h-5 w-5" />, label: "Profile", href: "/admin/profile" },
                { icon: <Settings className="h-5 w-5" />, label: "Settings", href: "#" },
            ]
        }

        return [
            ...baseLinks,
            { icon: <BookOpen className="h-5 w-5" />, label: "Courses", href: "#" },
            { icon: <Calendar className="h-5 w-5" />, label: "Schedule", href: "#" },
            { icon: <Users className="h-5 w-5" />, label: "Peers", href: "#" },
            { icon: <Settings className="h-5 w-5" />, label: "Settings", href: "#" },
        ]
    }

    const sidebarLinks = getSidebarLinks()

    const SidebarContent = () => (
        <div className="flex flex-col h-full">
            <div className="h-16 flex items-center px-6 border-b border-border shrink-0">
                <Link href="/" className="font-black text-xl tracking-tighter text-primary flex items-center gap-2">
                    <GraduationCap className="h-6 w-6" />
                    CITY SCHOOL
                </Link>
            </div>
            <div className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
                {sidebarLinks.map((link) => (
                    <Link
                        key={link.label}
                        href={link.href}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium hover:bg-primary/5 hover:text-primary active:scale-95 text-muted-foreground hover:text-foreground"
                    >
                        {link.icon}
                        {link.label}
                    </Link>
                ))}
            </div>
            <div className="p-4 border-t border-border shrink-0">
                <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl text-destructive hover:text-destructive hover:bg-destructive/5" onClick={handleLogout}>
                    <LogOut className="h-5 w-5" />
                    Logout
                </Button>
            </div>
        </div>
    )

    return (
        <div className="flex h-screen bg-muted/30 overflow-hidden">
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex flex-col w-64 bg-card border-r border-border h-full shrink-0">
                <SidebarContent />
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6 shrink-0 sticky top-0 md:static">
                    <div className="flex items-center gap-4 flex-1">
                        {/* Mobile Menu Trigger */}
                        <div className="md:hidden">
                            <Sheet>
                                <SheetTrigger asChild>
                                    <Button variant="ghost" size="icon" className="rounded-xl">
                                        <Menu className="h-6 w-6" />
                                    </Button>
                                </SheetTrigger>
                                <SheetContent side="left" className="p-0 w-72">
                                    <VisuallyHidden.Root>
                                        <SheetHeader>
                                            <SheetTitle>Navigation Menu</SheetTitle>
                                            <SheetDescription>Access dashboard sections and management tools</SheetDescription>
                                        </SheetHeader>
                                    </VisuallyHidden.Root>
                                    <SidebarContent />
                                </SheetContent>
                            </Sheet>
                        </div>

                        <div className="relative w-full max-w-md hidden sm:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <input
                                placeholder="Search records..."
                                className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-border/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-2 md:gap-4">
                        <ModeToggle />
                        <Button variant="ghost" size="icon" className="relative rounded-full">
                            <Bell className="h-5 w-5 text-muted-foreground" />
                            <span className="absolute top-2 right-2 h-2 w-2 bg-primary rounded-full ring-2 ring-card" />
                        </Button>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="p-0 h-9 w-9 md:h-10 md:w-10 rounded-full focus:ring-0">
                                    <Avatar className="h-9 w-9 md:h-10 md:w-10 border-2 border-primary/10 transition-colors hover:border-primary/30">
                                        <AvatarFallback className="bg-primary/5 text-primary font-bold">
                                            {user.name[0]}
                                        </AvatarFallback>
                                    </Avatar>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56 mt-2 rounded-xl shadow-xl border-border/50 bg-card/95 backdrop-blur-md">
                                <DropdownMenuLabel className="font-bold p-3">
                                    <p className="text-sm">{user.name}</p>
                                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{user.role}</p>
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="p-3 rounded-lg mx-1 cursor-pointer" asChild>
                                    <Link href="/admin/profile" className="flex items-center w-full">
                                        <UserIcon className="mr-3 h-4 w-4 text-muted-foreground" />
                                        <span className="font-medium">Profile</span>
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="p-3 rounded-lg mx-1 cursor-pointer">
                                    <Settings className="mr-3 h-4 w-4 text-muted-foreground" />
                                    <span className="font-medium">Settings</span>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="p-3 rounded-lg mx-1 cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/5" onClick={handleLogout}>
                                    <LogOut className="mr-3 h-4 w-4" />
                                    <span className="font-bold">Logout</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-10 scroll-smooth">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}
