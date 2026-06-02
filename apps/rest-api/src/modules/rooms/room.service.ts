import { prisma } from "../../config/prisma";

export const createRoom = async (data: any) => {
  return prisma.room.create({
    data,
  });
};

export const getRooms = async () => {
  return prisma.room.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getRoomById = async (id: string) => {
  return prisma.room.findUnique({
    where: { id },
  });
};

export const updateRoom = async (id: string, data: any) => {
  return prisma.room.update({
    where: { id },
    data,
  });
};

export const deleteRoom = async (id: string) => {
  return prisma.room.delete({
    where: { id },
  });
};