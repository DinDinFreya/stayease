import { z } from "zod";

export const createHotelSchema = z.object({
  managerId: z.string().uuid(),

  name: z
    .string()
    .min(3, "Hotel name must be at least 3 characters"),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters"),

  country: z
    .string()
    .min(2, "Country must be at least 2 characters"),

  city: z
    .string()
    .min(2, "City must be at least 2 characters"),

  address: z
    .string()
    .min(5, "Address must be at least 5 characters"),

  latitude: z.number(),

  longitude: z.number(),
});

export const updateHotelSchema = createHotelSchema.partial().omit({
  managerId: true,
});

export type CreateHotelInput = z.infer<
  typeof createHotelSchema
>;