import { prisma } from "../../config/prisma";

export const createHotel = async (data: any) => {
  return prisma.hotel.create({
    data,
  });
};

export const getHotels = async () => {
  return prisma.hotel.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getHotelById = async (id: string) => {
  return prisma.hotel.findUnique({
    where: { id },
  });
};

export const deleteHotel = async (id: string) => {
  return prisma.hotel.delete({
    where: { id },
  });
};

export const updateHotel = async (id: string, data: any) => {
  return prisma.hotel.update({
    where: { id },
    data,
  });
};