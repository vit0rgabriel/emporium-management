import express from "express"
import orderController from "../controllers/orderController.js"
import authMiddleware from "../middlewares/authMiddleware.js"
import adminMiddleware from "../middlewares/adminMiddleware.js"

const router = express.Router()

router.post("/", authMiddleware, orderController.createOrder)

router.get("/skills", authMiddleware, adminMiddleware, orderController.getAllOrders)

router.get("/:id", authMiddleware, orderController.getOrderById)

export default router