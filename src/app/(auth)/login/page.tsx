import { LoginForm } from "@/components/forms/login-form"
import { AuthFeatureShowcase } from "@/components/shared/auth-feature-showcase"

export default function LoginPage() {
    return (
        <div className="flex min-h-screen w-full flex-col lg:flex-row">
            {/* Left Side: Form */}
            <div className="flex w-full items-center justify-center p-8 lg:w-1/2 bg-background">
                <div className="w-full max-w-md">
                    <LoginForm />
                </div>
            </div>

            {/* Right Side: Feature Showcase */}
            <div className="hidden lg:block lg:w-1/2">
                <AuthFeatureShowcase />
            </div>
        </div>
    )
}
