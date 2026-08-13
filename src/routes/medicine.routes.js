import express from "express";

import {
  getAllMedicines,
  getMedicine,
  createNewMedicine,
  updateExistingMedicine,
  updateStatus,
  searchMedicine,
} from "../controllers/medicine.controller.js";

import { validate } from "../middleware/validate.middleware.js";
import { createMedicineSchema } from "../validators/medicine.validator.js";

const router = express.Router();

router.get("/", getAllMedicines);

router.get("/search", searchMedicine);

router.get("/:id", getMedicine);

router.post(
  "/",
  validate(createMedicineSchema),
  createNewMedicine
);

router.put("/:id", updateExistingMedicine);

router.patch("/:id/status", updateStatus);

export default router;