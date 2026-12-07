import Product from "../models/Product.js";

const createProduct = async (data) => {
    const { name, category, price } = data

    if (!name || !category || !price) {
        const error = new Error("Nome, categoria e preço são obrigatórios.")
        error.statuscode = 400
        throw error
    }

    const product = await Product.create({
        name,
        category,
        price,
        available
    })

    return {
        _id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt
    }

    return Product.findById(Product._id)
        .populate("productId", "name category price")
}

const getAllProducts = async () => {
    return Product.find()
        .populate("userId")
}

const getProductById = async (id) => {
    const product = await Product.findById(id)

    if (!product) {
        const error = new Error("Produto não encontrado")
        error.statusCode = 404
        throw error
    }

    return product
}

const getProductByProductId = async (productId) => {
    const product = await Product.findOne({ productId })

    if (!product) {
        const error = new Error("Produto não encontrado")
        error.statusCode = 404
        throw error
    }

    return product
}

const getProductsByCategory = async (category) => {
    const product = await Product.find({ category })

    if (!product) {
        const error = new Error("Produto nõa encontrado")
        error.statusCode = 404
        throw error
    }

    return product
}

const getProductDetailsByProductId = async (productId) => {
    const product = await Product.findOne({ productId })
        .select("name price category details productId ")

    if (!product) {
        const error = new Error("Produto não encontrado")
        error.statusCode = 404
        throw error
    }

    return product
}

const updateStatus = async (id, data) => {
    const { name, category, price, details } = data
    const product = await Product.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    })

        .populate("productId", "name category price details available")

    if (!product) {
        const error = new Error("Produto não encontrado")
        error.statusCode = 404
        throw error
    }

    return product
}

const updateProduct = async (id, data) => {
    const product = await Product.findByIdAndUpdate(id, data)

    if (!product) {
        const error = new Error("Produto não encontrado")
        error.statusCode = 404
        throw error
    }

    return product
}

const deleteProduct = async (id) => {
    const product = await Product.findByIdAndDelete()

    if (!product) {
        const error = new Error("Produto não encontrado")
        error.statusCode = 404
        throw error
    }

    return product
}

export default {
    createProduct,
    getAllProducts,
    getProductById,
    getProductByProductId,
    getProductsByCategory,
    getProductDetailsByProductId,
    updateStatus,
    updateProduct,
    deleteProduct
}