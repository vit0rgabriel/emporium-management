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

export default {
    createOrder,

}