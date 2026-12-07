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
            required
        }
    },
    {_id: false}
)

const OrderSchema = new mongoose.Schema(
    {
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            trim: true
        },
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
        value: {
            type: Number,
            required: true,
            trim: true
        },
        items: {
            type: Array,
            required: true,
            trim: true
        },
        status: {
            type: String,
            enum: ["em preparação", "pendente", "retirado", "pronto para retirada"],
            required: true
        }
    },
    {
        collection: "orders",
        timestamps: true
    }
)

export default mongoose.model("Order", OrderSchema)