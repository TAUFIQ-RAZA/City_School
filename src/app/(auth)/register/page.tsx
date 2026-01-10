import { RegisterForm } from "@/components/forms/register-form"
import { AuthFeatureShowcase } from "@/components/shared/auth-feature-showcase"

export default function RegisterPage() {
    return (
        <div className="flex min-h-screen w-full flex-col lg:flex-row">
            {/* Left Side: Form */}
            <div className="flex w-full items-center justify-center p-8 lg:w-1/2 bg-background">
                <div className="w-full max-w-md">
                    <RegisterForm />
                </div>
            </div>

            {/* Right Side: Feature Showcase */}
            <div className="hidden lg:block lg:w-1/2">
                <AuthFeatureShowcase />
            </div>
        </div>
    )
}
