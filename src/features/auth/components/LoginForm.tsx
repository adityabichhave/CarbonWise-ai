import React from "react";
import { useAuth } from "../hooks/useAuth";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function LoginForm() {
  const { loginForm, isLoading, onLoginSubmit } = useAuth();
  const { register, handleSubmit, formState: { errors } } = loginForm;

  return (
    <form onSubmit={handleSubmit(onLoginSubmit)} className="space-y-6" noValidate>
      <Input
        label="Email"
        type="email"
        placeholder="user@carbonwise.ai"
        error={errors.email?.message}
        {...register("email")}
      />
      <Input
        label="Password"
        type="password"
        placeholder="••••••••"
        error={errors.password?.message}
        {...register("password")}
      />
      
      <Button 
        type="submit" 
        className="w-full flex items-center justify-center gap-2 group mt-4"
        isLoading={isLoading}
      >
        Sign In
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
      </Button>
    </form>
  );
}
