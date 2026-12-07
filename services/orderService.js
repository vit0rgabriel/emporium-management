import Order from "../models/Order"

const createOrder = async (data) => {
    const { userId, paymentMethod, total, items } = data

    if (!userId || !paymentMethod || !total ) {
        const error = new Error("O id do produto, id do usuário, método de pagamento e total  são obrigatórios.")
        error.statuscode = 400
        throw error
    }

    const order1 = await Order.findById(userId)

    if (!order1) {
        const error = new Error("O id do usuário é obrigatório")
        error.statuscode = 400
        throw error
    }

    const orderExists = await Order.findOne({ userId })

    if (orderExists) {
        const error = new Error("O id do usuário já foi utilizado")
        error.statusCode = 400
        throw error
    }

    const order = await Order.create({
        userId,
        paymentMethod,
        value
    })

    return {
        _id: order.id,
        userId: order.userId,
        paymentMethod: order.paymentMethod,
        total: order.total,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt
    }

    return Order.findById(Order._id)
        .populate("userId", "userId paymentMethod total ")
}

export default {
    createOrder,

}