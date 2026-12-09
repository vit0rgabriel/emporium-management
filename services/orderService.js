import Order from "../models/Order.js"
import Product from "../models/Product.js"

const createOrder = async (userId, data) => {
    const { paymentMethod, items } = data

    const orderItems = [];
    let total = 0

    for (let i = 0; i < items.length; i++) {
        const product = await Product.findById(items[i].productId);

        if (!product) {
            throw new Error("Produto não encontrado")
        }

        if (!Number.isInteger(items[i].quantity) || items[i].quantity <= 0) {
            throw new Error("Quantidade inválida");
        }

        orderItems.push({
            productId: product._id,
            quantity: items[i].quantity,
            price: product.price
        })

        total = total + (product.price * items[i].quantity);
    }

    const order = await Order.create({
        userId,
        items: orderItems,
        total,
        paymentMethod
    })

    return {
        _id: order.id,
        userId: order.userId,
        items: order.items,
        paymentMethod: order.paymentMethod,
        total: order.total,
        status: order.status,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt
    }
}

const getAllOrders = async () => {
    return Order.find()
}

const getOrderById = async (id) => {
    const order = await Order.findById(id)

    if (!order) {
        throw new Error("Pedido não encontrado")
    }

    return order
}

const getMyOrders = async (userId) => {
    const order = await Order.find({ userId: userId })

    if (!order) {
        throw new Error("Pedido não encontrado")
    }

    return order
}

const countOrders = async () => {
    return Order.countDocuments()
}

const updateOrder = async (id, data) => {
    const order = await Order.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    })

    if (!order) {
        const error = new Error("Pedido não encontrada")
        error.statusCode = 404
        throw error
    }

    return order
}

const updateStatus = async (id, data) => {
    const order = await Order.findByIdAndUpdate(id, data)

    if (!order) {
        const error = new Error("Pedido não encontrada")
        error.statusCode = 404
        throw error
    }

    return order
}

const deleteOrder = async (id) => {
    const order = await Order.findByIdAndDelete(id)

    if (!order) {
        const error = new Error("Pedido não encontrada")
        error.statusCode = 404
        throw error
    }

    return order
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