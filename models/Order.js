import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
    {
        idProduct: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            trim: true
        },
        idUser: {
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