import { z } from "zod";

export const createRoomSchema = z.object({
  hotelId: z.string().uuid(),
  roomNumber: z.string().min(1),
  roomType: z.enum(["SINGLE", "DOUBLE", "DELUXE", "SUITE"]),
  capacity: z.number().min(1),
  pricePerNight: z.number().min(1),
});

export const updateRoomSchema = createRoomSchema.partial().omit({
  hotelId: true,
});