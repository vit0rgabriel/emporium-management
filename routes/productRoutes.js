import express from "express"
import productController from "../controllers/productController.js"
import authMiddleware from "../middlewares/authMiddleware.js"
import adminMiddleware from "../middlewares/adminMiddleware.js"

const router = express.Router()

router.post("/", authMiddleware, adminMiddleware, productController.createProduct)

router.get("/", authMiddleware, adminMiddleware, productController.getAllProducts)

router.get("/:id", productController.getProductById)

router.get("/:category/categoria", authMiddleware, productController.getProductsByCategory)

router.get("/:id/details", productController.getProductDetailsByProductId)

router.patch("/:id/update", authMiddleware, adminMiddleware, productController.updateStatus)

router.put("/:id/update", authMiddleware, adminMiddleware, productController.updateProduct)

router.delete("/:id/delete", authMiddleware, adminMiddleware, productController.deleteProduct)

export default router