import express from "express";
import authRoutes from "./modules/auth/auth.routes";
import hotelRoutes from "./modules/hotels/hotel.routes";
import roomRoutes from "./modules/rooms/room.routes";
import bookingRoutes from "./modules/bookings/booking.routes";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "StayEase API Running 🚀",
  });
});

app.use("/auth", authRoutes);
app.use("/hotels", hotelRoutes);
app.use("/rooms", roomRoutes);
app.use("/bookings", bookingRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});