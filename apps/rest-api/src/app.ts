import express from "express";
import authRoutes from "./modules/auth/auth.routes";
import hotelRoutes from "./modules/hotels/hotel.routes";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "StayEase API Running 🚀",
  });
});

app.use("/auth", authRoutes);
app.use("/hotels", hotelRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});