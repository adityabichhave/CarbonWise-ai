"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Leaf } from "lucide-react"
import { RegisterForm } from "@/features/auth/components/RegisterForm"

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative blurred blobs */}
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-500/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md glass-card p-8 rounded-3xl z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <Link href="/" aria-label="Go to homepage" className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20 mb-6 group hover:-translate-y-1 transition-transform">
            <Leaf className="w-8 h-8 group-hover:scale-110 transition-transform" aria-hidden="true" />
          </Link>
          <h1 className="text-3xl font-bold text-center tracking-tight">Create Account</h1>
          <p className="text-muted-foreground mt-2 text-center">Join us in making a difference.</p>
        </div>

        <RegisterForm />

        <p className="text-center text-sm text-muted-foreground mt-8">
          Already have an account? <Link href="/login" className="text-primary font-medium hover:underline">Sign in</Link>
        </p>
      </motion.div>
    </main>
  )
}
