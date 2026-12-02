import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        password: {
            type: String,
            required: true,
            select: true
        },
        telephone: {
            type: String,
            trim: true
        },
        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user"
        },
        ativo: {
            type: Boolean,
            default: true
        }
    },
    {
        collection: "users",
        timestamps: true
    }
)

export default mongoose.model("User", UserSchema)