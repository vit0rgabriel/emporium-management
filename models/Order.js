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
            validate: {
                validator: (items) => items.lenght > 0,
                message: "O pedido deve possuir pelo menos um item"
            }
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