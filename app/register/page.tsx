"use client"

import { useState } from "react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { AuthBrandingPanel } from "@/components/auth-branding-panel"
import {
  GraduationCap,
  Building2,
  Briefcase,
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
} from "lucide-react"
import { toast } from "sonner"

const roles = [
  {
    value: "student" as const,
    label: "Student",
    description: "Browse thesis opportunities and share your research ideas",
    icon: GraduationCap,
  },
  {
    value: "university" as const,
    label: "University",
    description: "Post thesis projects and connect with talented students",
    icon: Building2,
  },
  {
    value: "company" as const,
    label: "Company",
    description: "Offer industry thesis projects and recruit top talent",
    icon: Briefcase,
  },
]

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [selectedRole, setSelectedRole] = useState<"student" | "university" | "company" | null>(null)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("Registration submitted! Please log in with your credentials.")
  }

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Left Panel */}
      <AuthBrandingPanel />

      {/* Right Panel — Register Form */}
      <div className="flex w-full flex-col lg:w-[60%]">
        <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-8 sm:px-10 lg:px-14 xl:px-20">
          <div className="w-full max-w-[420px]">
            {/* Mobile logo */}
            <Link href="/" className="mb-6 flex items-center gap-2.5 transition-opacity hover:opacity-80 lg:hidden">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <GraduationCap className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-sm font-semibold text-foreground">Graduate Corner</span>
            </Link>

            {/* Header */}
            <div className="mb-6">
              <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                Create your account
              </h2>
              <p className="mt-1 text-[13px] text-muted-foreground">
                {step === 1
                  ? "Choose how you want to use Graduate Corner"
                  : "Fill in your details to get started"}
              </p>
            </div>

            {/* Step Indicator */}
            <div className="mb-6 flex items-center gap-0">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                1
              </div>
              <div className={`mx-1 h-0.5 w-10 rounded-full transition-colors ${step >= 2 ? "bg-primary" : "bg-border"}`} />
              <div className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold transition-colors ${step >= 2 ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground ring-1 ring-border"}`}>
                2
              </div>
            </div>

            {step === 1 ? (
              <>
                {/* Role Selection */}
                <div className="space-y-3">
                  {roles.map((role) => (
                    <button
                      key={role.value}
                      type="button"
                      onClick={() => setSelectedRole(role.value)}
                      className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all duration-200 ${
                        selectedRole === role.value
                          ? "border-primary/40 bg-primary/[0.04] ring-1 ring-primary/20"
                          : "border-border bg-card hover:border-border hover:bg-secondary/50"
                      }`}
                    >
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                        selectedRole === role.value ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground"
                      }`}>
                        <role.icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-semibold text-foreground">{role.label}</p>
                        <p className="text-[12px] leading-relaxed text-muted-foreground">{role.description}</p>
                      </div>
                      <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                        selectedRole === role.value
                          ? "border-primary bg-primary"
                          : "border-border"
                      }`}>
                        {selectedRole === role.value && (
                          <div className="h-2 w-2 rounded-full bg-primary-foreground" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Continue Button */}
                <button
                  type="button"
                  disabled={!selectedRole}
                  onClick={() => setStep(2)}
                  className="mt-6 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary text-[13px] font-medium text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </>
            ) : (
              <>
                {/* Back button */}
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="mb-4 flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back
                </button>

                {/* Registration Form */}
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-[13px] font-medium text-foreground">
                      {selectedRole === "student" ? "Full Name" : "Organization Name"}
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder={
                        selectedRole === "student"
                          ? "John Doe"
                          : selectedRole === "university"
                            ? "University of Munich"
                            : "Company Name"
                      }
                      required
                      className="h-10 rounded-lg border-border bg-card px-3.5 text-[13px]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="reg-email" className="text-[13px] font-medium text-foreground">
                      Email
                    </label>
                    <Input
                      id="reg-email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      className="h-10 rounded-lg border-border bg-card px-3.5 text-[13px]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="reg-password" className="text-[13px] font-medium text-foreground">
                      Password
                    </label>
                    <div className="relative">
                      <Input
                        id="reg-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a password"
                        required
                        className="h-10 rounded-lg border-border bg-card px-3.5 pr-10 text-[13px]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {selectedRole === "student" && (
                    <div className="space-y-1.5">
                      <label htmlFor="about" className="text-[13px] font-medium text-foreground">
                        About <span className="font-normal text-muted-foreground">(optional)</span>
                      </label>
                      <Textarea
                        id="about"
                        placeholder="Tell us about yourself, your studies, and interests..."
                        rows={3}
                        className="rounded-lg border-border bg-card px-3.5 text-[13px] resize-none"
                      />
                    </div>
                  )}

                  {selectedRole !== "student" && (
                    <>
                      <div className="space-y-1.5">
                        <label htmlFor="website" className="text-[13px] font-medium text-foreground">
                          Website
                        </label>
                        <Input
                          id="website"
                          type="url"
                          placeholder="https://www.example.com"
                          className="h-10 rounded-lg border-border bg-card px-3.5 text-[13px]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="bio" className="text-[13px] font-medium text-foreground">
                          Description
                        </label>
                        <Textarea
                          id="bio"
                          placeholder={`Tell us about your ${selectedRole}...`}
                          rows={3}
                          className="rounded-lg border-border bg-card px-3.5 text-[13px] resize-none"
                        />
                      </div>
                    </>
                  )}

                  <button
                    type="submit"
                    className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary text-[13px] font-medium text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md active:scale-[0.99]"
                  >
                    Create account
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </form>
              </>
            )}

            {/* Footer */}
            <p className="mt-5 text-center text-[13px] text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-foreground hover:text-primary transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="shrink-0 border-t border-border/50 px-6 py-3 text-center text-[11px] text-muted-foreground">
          © {new Date().getFullYear()} Graduate Corner. All rights reserved.
        </div>
      </div>
    </div>
  )
}
