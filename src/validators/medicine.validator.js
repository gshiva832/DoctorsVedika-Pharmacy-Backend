import { z } from "zod";

export const createMedicineSchema = z.object({
  category_id: z
    .string()
    .uuid()
    .nullable()
    .optional(),

  name: z
    .string()
    .trim()
    .min(1, "Medicine name is required")
    .max(150, "Medicine name is too long"),

  generic_name: z
    .string()
    .trim()
    .max(150)
    .optional()
    .nullable(),

  brand_name: z
    .string()
    .trim()
    .max(150)
    .optional()
    .nullable(),

  manufacturer: z
    .string()
    .trim()
    .max(150)
    .optional()
    .nullable(),

  strength: z
    .string()
    .trim()
    .max(100)
    .optional()
    .nullable(),

  dosage_form: z
    .string()
    .trim()
    .max(100)
    .optional()
    .nullable(),

  pack_size: z
    .string()
    .trim()
    .max(100)
    .optional()
    .nullable(),

  unit: z
    .string()
    .trim()
    .max(50)
    .optional()
    .nullable(),

  hsn_code: z
    .string()
    .trim()
    .max(20)
    .optional()
    .nullable(),

  gst_percentage: z
    .number()
    .min(0, "GST cannot be negative")
    .max(100, "GST cannot exceed 100%")
    .default(0),

  mrp: z
    .number()
    .positive("MRP must be greater than zero")
    .optional()
    .nullable(),

  reorder_level: z
    .number()
    .int()
    .min(0, "Reorder level cannot be negative")
    .default(0),

  requires_prescription: z
    .boolean()
    .default(false),

  description: z
    .string()
    .trim()
    .max(1000)
    .optional()
    .nullable(),

  status: z
    .enum(["active", "inactive"])
    .default("active"),
});