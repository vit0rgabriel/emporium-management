import mongoose, { mongo } from "mongoose";

const orderItemSchema = new mongoose.Schema(
    {
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },
        quantity: {
            type: Number,
            required: true,
            min: 1
        },
        price: {
            type: Number,
            required: true
        }
    },
    {_id: false}
)

const OrderSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            trim: true
        },
        paymentMethod: {
            type: String,
            required: true,
            enum: ["cartao", "pix"],
        },
        total: {
            type: Number,
            required: true,
            min: 0
        },
        items: {
            type: [orderItemSchema],
            required: true,
        },
        status: {
            type: String,
            enum: ["em preparação", "pendente", "retirado", "pronto para retirada"],
            default: "pendente"
        }
    },
    {
        collection: "orders",
        timestamps: true
    }
)

export default mongoose.model("Order", OrderSchema)
