import express from "express";
import { SpecialtyController } from "./specialty.controller";

const router = express.Router();

router.post("/specialties", SpecialtyController.createSpecialty);
router.get("/", SpecialtyController.getAllSpecialties);
router.delete("/:id", SpecialtyController.createSpecialty);

export const SpecialtyRoutes = router;
