import express from "express"
import userController from "../controllers/userController.js"
import authMiddleware from "../middlewares/authMiddleware.js"
import adminMiddleware from "../middlewares/adminMiddleware.js"

const router = express.Router()

router.get("/me", authMiddleware, userController.getMe)
router.get("/", authMiddleware, adminMiddleware, userController.getUsers)
router.put("/me", authMiddleware, userController.updateMe)
router.delete("/:id", authMiddleware, userController.deleteUser)

export default router