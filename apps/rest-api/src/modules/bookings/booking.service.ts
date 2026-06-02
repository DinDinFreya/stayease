import { prisma } from "../../config/prisma";

export const createBooking = async (data: any) => {
  const room = await prisma.room.findUnique({
    where: {
      id: data.roomId,
    },
  });

  if (!room) {
    throw new Error("Room not found");
  }

  const checkInDate = new Date(data.checkIn);
  const checkOutDate = new Date(data.checkOut);

  const nights = Math.ceil(
    (checkOutDate.getTime() - checkInDate.getTime()) /
      (1000 * 60 * 60 * 24)
  );

  if (nights <= 0) {
    throw new Error("Check-out date must be after check-in date");
  }

  const totalPrice = Number(room.pricePerNight) * nights;

  return prisma.booking.create({
    data: {
      userId: data.userId,
      roomId: data.roomId,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      guestCount: data.guestCount,
      totalPrice,
      currency: "USD",
      status: "PENDING",
    },
  });
};

export const getBookings = async () => {
  return prisma.booking.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getBookingById = async (id: string) => {
  return prisma.booking.findUnique({
    where: { id },
  });
};

export const cancelBooking = async (id: string) => {
  return prisma.booking.update({
    where: { id },
    data: {
      status: "CANCELLED",
    },
  });
};