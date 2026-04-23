import express from "express";
import {
  createStockOut,
  getStockOut,
  getOneStockOut,
  updateStockOut,
  deleteStockOut
} from "../controllers/stock_out.controller.js";

const router = express.Router();

router.post("/", createStockOut);
router.get("/", getStockOut);
router.get("/:id", getOneStockOut);
router.put("/:id", updateStockOut);
router.delete("/:id", deleteStockOut);

export default router;