import { addSparePart, getSpareParts } from "../controllers/spare_parts.controller.js";
import Router from "express"

let router = Router()

router.post("/", addSparePart)
router.get("/", getSpareParts)

export default router