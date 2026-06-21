import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(8, { message: "Password must be at least 8 characters" }),
});

export const registerSchema = loginSchema.extend({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }).max(50),
});

export const footprintSchema = z.object({
  transportType: z.enum(["gasoline_sedan", "gasoline_suv", "hybrid", "ev", "motorcycle", "public_transport", "none"]),
  milesDriven: z.number().min(0).max(10000),
  flightsTaken: z.number().min(0).max(100),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type FootprintInput = z.infer<typeof footprintSchema>;
