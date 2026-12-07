import orderService from "../services/orderService.js";

const createOrder = async (req, res, next) => {
    try {
        const product = await orderService.createOrder(req.body)

        res.status(201).json({
            message: "Pedido criado com sucesso",
            data: product,
        })
    } catch (error) {
        next(error)
    }
}

export default {
    createOrder,
    
}