import orderService from "../services/orderService.js";

const createOrder = async (req, res, next) => {
    try {
        const { items, paymentMethod } = req.body

        const userId = req.user.id

        const order = await orderService.createOrder(userId, {
            items,
            paymentMethod
        })

        return res.status(201).json({
            message: "Pedido criado com sucesso",
            order
        })
    } catch (error) {
        next(error)
    }
}

const getAllOrders = async (req, res, next) => {
    try {
        const order = await orderService.getAllOrders()

        return res.status(200).json({
            message: "Pedido criado com sucesso",
            order
        })
    } catch (error) {
        next(error)
    }
}

const getOrderById = async (req, res, next) => {
    try {
        const order = await orderService.getOrderById(req.params.id)

        return res.status(200).json({
            message: "Pedido criado com sucesso",
            order
        })
    } catch (error) {
        next(error)
    }
}

export default {
    createOrder,
    getAllOrders,
    getOrderById
}