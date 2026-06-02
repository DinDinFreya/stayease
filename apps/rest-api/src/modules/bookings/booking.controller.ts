import { Request, Response } from "express";
import { createBookingSchema } from "./booking.validation";
import {
  cancelBooking,
  createBooking,
  getBookingById,
  getBookings,
} from "./booking.service";

export const create = async (req: Request, res: Response) => {
  try {
    const data = createBookingSchema.parse(req.body);
    const booking = await createBooking(data);

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: booking,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const list = async (_req: Request, res: Response) => {
  const bookings = await getBookings();

  res.json({
    success: true,
    data: bookings,
  });
};

export const detail = async (req: Request, res: Response) => {
  const id = String(req.params.id);
  const booking = await getBookingById(id);

  res.json({
    success: true,
    data: booking,
  });
};

export const cancel = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const booking = await cancelBooking(id);

    res.json({
      success: true,
      message: "Booking cancelled successfully",
      data: booking,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};