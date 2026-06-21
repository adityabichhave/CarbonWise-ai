import React from "react";
import { motion } from "framer-motion";
import { Calculator } from "lucide-react";
import { useCalculator } from "../hooks/useCalculator";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function CalculatorForm() {
  const { step, isCalculating, form, nextStep, restart, calculateFootprint } = useCalculator();
  const { register, formState: { errors } } = form;

  return (
    <motion.div
      key={step}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card p-8"
      role="region"
      aria-label="Calculator Form Step"
    >
      {step === 1 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold mb-6">Transportation Habits</h2>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="transportType" className="block text-sm font-medium">Primary Vehicle Type</label>
              <select 
                id="transportType"
                className="w-full p-4 rounded-xl bg-background/50 border border-border focus:border-primary outline-none transition-colors"
                {...register("transportType")}
              >
                <option value="gasoline_sedan">Gasoline Car (Sedan)</option>
                <option value="gasoline_suv">Gasoline Car (SUV)</option>
                <option value="hybrid">Hybrid Car</option>
                <option value="ev">Electric Vehicle</option>
                <option value="motorcycle">Motorcycle</option>
                <option value="public_transport">None / Public Transport</option>
              </select>
              {errors.transportType && <p className="text-sm text-destructive">{errors.transportType.message}</p>}
            </div>

            <Input
              label="Miles driven per week"
              type="number"
              placeholder="e.g. 150"
              error={errors.milesDriven?.message}
              {...register("milesDriven", { valueAsNumber: true })}
            />

            <Input
              label="Flights taken this year"
              type="number"
              placeholder="e.g. 2"
              error={errors.flightsTaken?.message}
              {...register("flightsTaken", { valueAsNumber: true })}
            />
          </div>

          <div className="pt-6 flex justify-end">
            <Button onClick={nextStep} variant="primary">
              Next: Energy Usage
            </Button>
          </div>
        </div>
      )}

      {step > 1 && (
        <div className="text-center py-12">
          <Calculator className="w-16 h-16 text-primary mx-auto mb-6" aria-hidden="true" />
          <h2 className="text-2xl font-bold mb-2">Calculating Your Footprint...</h2>
          <p className="text-muted-foreground mb-8">Analyzing your inputs across all categories.</p>
          <Button onClick={restart} variant="secondary">
            Restart Calculator
          </Button>
        </div>
      )}
    </motion.div>
  );
}
