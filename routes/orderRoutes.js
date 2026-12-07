import express from "express"
import orderController from "../controllers/orderController.js"
import authMiddleware from "../middlewares/authMiddleware.js"
import adminMiddleware from "../middlewares/adminMiddleware.js"

const router = express.Router()

router.post("/", authMiddleware, orderController.createOrder)

export default router