import { addSparePart, getSpareParts } from "../controllers/spare_parts.controller.js";
import Router from "express"

let router = Router()

router.post("/spare-parts", addSparePart)
router.get("/spare-parts", getSpareParts)

export default router