import {addStockIn, getStockIn} from "../controllers/stock_in.controller.js"
import Router from "express"

let router = Router()

router.get("/stockin", getStockIn)
router.post("/stockin", addStockIn)

export default router