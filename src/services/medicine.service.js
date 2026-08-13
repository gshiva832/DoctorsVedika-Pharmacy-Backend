import {
  findAllMedicines,
  findMedicineById,
  createMedicine,
  updateMedicine,
  updateMedicineStatus,
  searchMedicines,
} from "../repositories/medicine.repository.js";

export async function getMedicines() {
  return await findAllMedicines();
}

export async function getMedicineById(id) {
  return await findMedicineById(id);
}

export async function addMedicine(medicine) {
  return await createMedicine(medicine);
}

export async function editMedicine(id, medicine) {
  return await updateMedicine(id, medicine);
}

export async function changeMedicineStatus(id, status) {
  return await updateMedicineStatus(id, status);
}

export async function findMedicines(search) {
  return await searchMedicines(search);
}