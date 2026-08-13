import {
  getMedicines,
  getMedicineById,
  addMedicine,
  editMedicine,
  changeMedicineStatus,
  findMedicines,
} from "../services/medicine.service.js";

export async function getAllMedicines(req, res) {
  try {
    const { data, error } = await getMedicines();

    if (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch medicines",
    });
  }
}

export async function getMedicine(req, res) {
  try {
    const { id } = req.params;

    const { data, error } = await getMedicineById(id);

    if (error) {
      return res.status(404).json({
        success: false,
        message: "Medicine not found",
      });
    }

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch medicine",
    });
  }
}

export async function createNewMedicine(req, res) {
  try {
    const { data, error } = await addMedicine(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.status(201).json({
      success: true,
      message: "Medicine created successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create medicine",
    });
  }
}

export async function updateExistingMedicine(req, res) {
  try {
    const { id } = req.params;

    const { data, error } = await editMedicine(
      id,
      req.body
    );

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.json({
      success: true,
      message: "Medicine updated successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update medicine",
    });
  }
}

export async function updateStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["active", "inactive"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    const { data, error } =
      await changeMedicineStatus(id, status);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.json({
      success: true,
      message: "Medicine status updated",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update status",
    });
  }
}

export async function searchMedicine(req, res) {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
      });
    }

    const { data, error } =
      await findMedicines(q);

    if (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Search failed",
    });
  }
}