import express from "express"
import orderController from "../controllers/orderController.js"
import authMiddleware from "../middlewares/authMiddleware.js"
import adminMiddleware from "../middlewares/adminMiddleware.js"

const router = express.Router()

router.post("/create", authMiddleware, orderController.createOrder)

router.get("/skills", authMiddleware, adminMiddleware, orderController.getAllOrders)

router.get("/:id", authMiddleware, orderController.getOrderById)

router.get("//myOrders", authMiddleware, orderController.getMyOrders)

router.get("//count", authMiddleware, adminMiddleware, orderController.countOrders)

router.put("/:id", authMiddleware, orderController.updateOrder)

router.patch("/:id/status", authMiddleware, adminMiddleware, orderController.updateStatus)

router.delete("/:id", authMiddleware, adminMiddleware, orderController.deleteOrder)

export default router