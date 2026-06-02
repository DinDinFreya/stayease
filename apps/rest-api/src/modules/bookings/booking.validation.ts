import { z } from "zod";

export const createBookingSchema = z.object({
  userId: z.string().uuid(),
  roomId: z.string().uuid(),
  checkIn: z.string().datetime(),
  checkOut: z.string().datetime(),
  guestCount: z.number().min(1),
});