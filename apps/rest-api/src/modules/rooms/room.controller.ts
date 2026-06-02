import { Request, Response } from "express";
import { createRoomSchema, updateRoomSchema } from "./room.validation";
import {
  createRoom,
  deleteRoom,
  getRoomById,
  getRooms,
  updateRoom,
} from "./room.service";

export const create = async (req: Request, res: Response) => {
  try {
    const data = createRoomSchema.parse(req.body);
    const room = await createRoom(data);

    res.status(201).json({
      success: true,
      message: "Room created successfully",
      data: room,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const list = async (_req: Request, res: Response) => {
  const rooms = await getRooms();

  res.json({
    success: true,
    data: rooms,
  });
};

export const detail = async (req: Request, res: Response) => {
  const id = String(req.params.id);
  const room = await getRoomById(id);

  res.json({
    success: true,
    data: room,
  });
};

export const update = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const data = updateRoomSchema.parse(req.body);
    const room = await updateRoom(id, data);

    res.json({
      success: true,
      message: "Room updated successfully",
      data: room,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const remove = async (req: Request, res: Response) => {
  const id = String(req.params.id);
  await deleteRoom(id);

  res.json({
    success: true,
    message: "Room deleted successfully",
  });
};