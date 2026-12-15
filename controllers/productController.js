import productService from "../services/productService.js";

const createProduct = async (req, res, next) => {
    try {
        const { name, description, price, category, available, image } = req.body;
        const product = await productService.createProduct(req.body)

        res.status(201).json({
            message: "Produto criado com sucesso",
            data: product,
        })
    } catch (error) {
        next(error)
    }
}

const getAllProducts = async (req, res, next) => {
    try {
        const product = await productService.getAllProducts()

        res.status(200).json({
            message: "Produtos mostrados com sucesso",
            data: product
        })
    } catch (error) {
        next(error)
    }
}

const getProductById = async (req, res, next) => {
    try {
        const product = await productService.getProductById(req.params.id)

        res.status(200).json({
            message: "Produto mostrado com sucesso",
            data: product
        })
    } catch (error) {
        next(error)
    }
}

const getProductByProductId = async (req, res, next) => {
    try {
        const product = await productService.getProductByProductId(req.params.productId)

        res.status(200).json({
            message: "Produtos mostrados com sucesso",
            data: product
        })
    } catch (error) {
        next(error)
    }
}

const getProductsByCategory = async (req, res, next) => {
    try {
        const product = await productService.getProductsByCategory(req.params.category)

        res.status(200).json({
            message: "Produto mostrado com sucesso",
            data: product
        })
    } catch (error) {
        next(error)
    }
}

const getProductDetailsByProductId = async (req, res, next) => {
    try {
        const product = await productService.getProductDetailsByProductId(req.params.productId)

        res.status(200).json({
            message: "Produto mostrado com sucesso",
            data: product
        })
    } catch (error) {
        next(error)
    }
}

const updateStatus = async (req, res, next) => {
    try {
        const { name, description, price, category, available, image } = req.body;
        const product = await productService.updateStatus(req.params.id, req.body)

        res.status(200).json({
            message: "Produto atualizado com sucesso",
            data: product
        })
    } catch (error) {
        next(error)
    }
}

const updateProduct = async (req, res, next) => {
    try {
        const { name, description, price, category, available, image } = req.body;
        const product = await productService.updateProduct(req.params.id, req.body)

        res.status(200).json({
            message: "Produto atualizado com sucesso",
            data: product
        })
    } catch (error) {
        next(error)
    }
}

const deleteProduct = async (req, res, next) => {
    try {
        const product = await productService.deleteProduct(req.params.id)

        res.status(200).json({
            message: "Produto deletado com sucesso",
            data: product
        })
    } catch (error) {
        next(error)
    }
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