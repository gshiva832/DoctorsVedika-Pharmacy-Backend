import express from "express";
import cors from "cors";

import pharmacyRoutes from "./routes/pharmacy.routes.js";
import medicineRoutes from "./routes/medicine.routes.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Doctors Vedika Pharmacy API is running",
  });
});

app.use("/api/pharmacy", pharmacyRoutes);
app.use("/api/medicines", medicineRoutes);

export default app;