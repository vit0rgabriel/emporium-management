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
            message: "Pedido mostrados com sucesso",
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
            message: "Pedido mostrado com sucesso",
            order
        })
    } catch (error) {
        next(error)
    }
}

const getMyOrders = async (req, res, next) => {
    try {
        const order = await orderService.getMyOrders(req.user._id)

        return res.status(200).json({
            message: "Pedido mostrado com sucesso",
            order
        })
    } catch (error) {
        next(error)
    }
}

const countOrders = async (req, res, next) => {
    try {
        const order = await orderService.countOrders()

        res.status(200).json({
            message: "Pedido contado com sucesso",
            count: order,
        })
    } catch (error) {
        next(error)
    }
}

const updateOrder = async (req, res, next) => {
    try {
        const order = await orderService.updateOrder(req.params.id, req.body)

        res.status(200).json({
            message: "Pedido modificado com sucesso",
            data: order,
        })
    } catch (error) {
        next(error)
    }
}

const updateStatus = async (req, res, next) => {
    try {
        const order = await orderService.updateOrder(req.params.id, req.body)
      
        res.status(200).json({
            message: "Pedido modificado com sucesso",
            data: order,
        })
    } catch (error) {
        next(error)
    }
}

const deleteOrder = async (req, res, next) => {
    try {
        const order = await orderService.deleteOrder(req.params.id)
     
        res.status(200).json({
            message: "Pedido modificado com sucesso",
            data: order,
        })
    } catch (error) {
        next(error)
    }
}

export default {
    createOrder,
    getAllOrders,
    getOrderById,
    getMyOrders,
    countOrders,
    updateOrder,
    updateStatus,
    deleteOrder
}