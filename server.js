import express from "express";
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./config/db.js";

import orderRoutes from "./routes/orderRoutes.js"

import productRoutes from "./routes/productRoutes.js"

import userRoutes from "./routes/userRoutes.js"

import authRoutes from "./routes/authRoutes.js"

dotenv.config()

const app = express();
const PORT = process.env.PORT || 8090


app.use(cors())

app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        message: "Servidor rodando"
    })
})

app.use("/users", userRoutes)

app.use("/orders", orderRoutes)

app.use("/auth", authRoutes)

app.use("/products", productRoutes)

app.use((error, req, res, next) => {
    console.log(error.message)

    res.status(error.statusCode || 500).json({
        error: error.message
    })
})

app.use(express.json({ limit: "10mb" }));

app.use(express.urlencoded({ limit: "10mb", extended: true }));

const startServer = async () => {
    try {
        await connectDB()
        app.listen(PORT, () => {
            console.log("O servidor está rodando na porta: ", PORT)

        });
    } catch (error) {
        console.log("Erro ao iniciar o servidor:", error.message)
    };
};

startServer();