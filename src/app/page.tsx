"use client";

import Link from "next/link";
import { GraduationCap, ShieldCheck, Users, BarChart3, Clock, BookOpen, LayoutDashboard, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store/useAppStore";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function LandingPage() {
  const { user } = useAppStore();

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-b from-background to-secondary/20">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none max-w-4xl mx-auto">
                  Modern Education Management for <span className="text-primary italic">World-Class</span> Schools
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl lg:text-2xl">
                  Empowering educators with data-driven insights, seamless communication, and automated administration. Everything you need to run a modern school.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/20" asChild>
                  <Link href={user ? `/${user.tenantId}` : "/login"}>
                    <LayoutDashboard className="mr-2 h-5 w-5" /> {user ? "Go to Dashboard" : "Get Started"}
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                  Watch Demo
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 border-t border-border/40">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Engineered for Excellence</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                  Our platform integrates every aspect of school management into a single, intuitive interface.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-3">
              <FeatureCard
                icon={<ShieldCheck className="h-10 w-10 text-primary" />}
                title="Secure & Reliable"
                description="Enterprise-grade security ensuring your student and staff data is always protected and encrypted."
              />
              <FeatureCard
                icon={<Users className="h-10 w-10 text-primary" />}
                title="Student Centric"
                description="Track academic progress, attendance, and behavioral patterns in real-time to support student success."
              />
              <FeatureCard
                icon={<BarChart3 className="h-10 w-10 text-primary" />}
                title="Advanced Analytics"
                description="Visualize performance trends across departments and make informed decisions with powerful reporting."
              />
              <FeatureCard
                icon={<BookOpen className="h-10 w-10 text-primary" />}
                title="Curriculum Planning"
                description="Manage lessons, assignments, and digital resources in a centralized hub accessible by teachers and students."
              />
              <FeatureCard
                icon={<Clock className="h-10 w-10 text-primary" />}
                title="Attendance Automation"
                description="Save time with automated attendance tracking and instant notifications for parents."
              />
              <FeatureCard
                icon={<LayoutDashboard className="h-10 w-10 text-primary" />}
                title="Unified Dashboard"
                description="A bird's eye view for administrators to monitor everything from finances to daily operations."
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-16 md:py-24 lg:py-32 bg-primary">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-primary-foreground">Ready to Transform Your School?</h2>
                <p className="max-w-[600px] text-primary-foreground/80 md:text-xl/relaxed">
                  Join hundreds of world-class institutions using City School to manage their future.
                </p>
              </div>
              <Button size="lg" variant="secondary" className="h-14 px-10 text-lg font-bold">
                Book a Free Consultation
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-6 border-t border-border/40">
        <div className="container px-4 md:px-6 mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground whitespace-nowrap">© 2026 City School Management. All rights reserved.</p>
          <nav className="flex gap-4 sm:gap-6">
            <Link className="text-sm hover:underline underline-offset-4 text-muted-foreground hover:text-primary transition-colors" href="#">Terms</Link>
            <Link className="text-sm hover:underline underline-offset-4 text-muted-foreground hover:text-primary transition-colors" href="#">Privacy</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-background p-8 transition-all hover:shadow-2xl hover:-translate-y-1">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative z-10 space-y-4">
        <div className="inline-block rounded-xl bg-primary/10 p-4">
          {icon}
        </div>
        <h3 className="text-2xl font-bold">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  )
}
