import Order from "../models/Order"

const createOrder = async (data) => {
    const { productId, userId, paymentMethod, value, items } = data

    if (!productId || !userId || !paymentMethod || !value ) {
        const error = new Error("O id do produto, id do usuário, método de pagamento e valor  são obrigatórios.")
        error.statuscode = 400
        throw error
    }

    const order = await Order.create({
        productId,
        userId,
        paymentMethod,
        value,
        items
    })

    return {
        _id: order.id,
        productId: order.productId,
        userId: order.userId,
        paymentMethod: order.paymentMethod,
        value: order.value,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt
    }

    return Product.findById(Product._id)
        .populate("productId", "name category price")
}

export default {

}