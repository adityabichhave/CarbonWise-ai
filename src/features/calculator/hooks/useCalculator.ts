import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { footprintSchema, FootprintInput } from "@/lib/validations";

export function useCalculator() {
  const [step, setStep] = useState(1);
  const [isCalculating, setIsCalculating] = useState(false);

  const form = useForm<FootprintInput>({
    resolver: zodResolver(footprintSchema),
    defaultValues: {
      transportType: "gasoline_sedan",
      milesDriven: 0,
      flightsTaken: 0,
    },
  });

  const nextStep = () => {
    setStep((prev) => prev + 1);
  };

  const restart = () => {
    setStep(1);
    form.reset();
  };

  const calculateFootprint = async (data: FootprintInput) => {
    setIsCalculating(true);
    try {
      // Simulate API calculation
      await new Promise((resolve) => setTimeout(resolve, 1500));
      // In a real app, send data to backend and get results
    } finally {
      setIsCalculating(false);
    }
  };

  return {
    step,
    isCalculating,
    form,
    nextStep,
    restart,
    calculateFootprint,
  };
}
