import User from "../models/User.js";

const getUsers = async () => {
    return User.find()
}


const updateMe = async (userId, data) => {
    delete data.role
    delete data.ativo
    delete data.password

    if (data.email) {
        const emailExists = await User.findOne({
            email: data.email,
            _id: { $ne: userId }
        })

        if (emailExists) {
            throw new Error("Já existe um usuário com este")
        }

    }


    const user = await User.findByIdAndUpdate(userId, data, {
        new: true,
        runValidators: true
    })

    return user
}

const deleteUser = async (id) => {
    const user = await User.findByIdAndDelete(id)

    if (!user) {
        const error = new Error("Usuário não encontrado")
        error.statusCode = 404
        throw error
    }

    return user
}


export default {
    getUsers,
    updateMe,
    deleteUser
}