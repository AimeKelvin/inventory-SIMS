import {addStockIn, getStockIn} from "../controllers/stock_in.controller.js"
import Router from "express"

let router = Router()

router.get("/", getStockIn)
router.post("/", addStockIn)

export default router