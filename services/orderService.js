import Order from "../models/Order.js"
import Product from "../models/Product.js"

const createOrder = async (userId, data) => {
    const { paymentMethod, items } = data

    const orderItems = [];
    let total = 0

    for (let i = 0; i < items.lenght; i++) {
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
            unitPrice: product.price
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
        paymentMethod: order.paymentMethod,
        total: order.total,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt
    }
}

export default {
    createOrder,

}