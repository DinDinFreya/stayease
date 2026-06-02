import { Request, Response } from "express";

import {
  createHotel,
  getHotels,
  getHotelById,
  deleteHotel,
  updateHotel
} from "./hotel.service";

import {
  createHotelSchema,
  updateHotelSchema,
} from "./hotel.validation";

export const create = async (
  req: Request,
  res: Response
) => {
  try {
    const data = createHotelSchema.parse(req.body);

    const hotel = await createHotel(data);

    res.status(201).json({
      success: true,
      message: "Hotel created successfully",
      data: hotel,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const data = updateHotelSchema.parse(req.body);

    const hotel = await updateHotel(id, data);

    res.json({
      success: true,
      message: "Hotel updated successfully",
      data: hotel,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const list = async (
  req: Request,
  res: Response
) => {
  const hotels = await getHotels();

  res.json({
    success: true,
    data: hotels,
  });
};

export const detail = async (req: Request, res: Response) => {
  const id = String(req.params.id);
  const hotel = await getHotelById(id);

  res.json({
    success: true,
    data: hotel,
  });
};

export const remove = async (req: Request, res: Response) => {
  const id = String(req.params.id);
  await deleteHotel(id);

  res.json({
    success: true,
    message: "Hotel deleted successfully",
  });
};