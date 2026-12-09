import express from "express"
import orderController from "../controllers/orderController.js"
import authMiddleware from "../middlewares/authMiddleware.js"
import adminMiddleware from "../middlewares/adminMiddleware.js"

const router = express.Router()

router.post("/create", authMiddleware, orderController.createOrder)

router.get("/skills", authMiddleware, adminMiddleware, orderController.getAllOrders)

router.get("/:id", authMiddleware, orderController.getOrderById)

router.get("/myOrders/ord", authMiddleware, orderController.getMyOrders)

router.get("/count", authMiddleware, adminMiddleware, orderController.countOrders)

router.get("/total", authMiddleware, adminMiddleware, orderController.getOrderByTotal)

router.put("/", authMiddleware, orderController.updateOrder)
export default router