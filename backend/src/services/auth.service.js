import jwt from 'jsonwebtoken'
import usermodel from '../model/user.model'


export const generateToken = async (userId) => {
    jwt.sign({
        id: userId
    },
        process.env.JWT_SECRET
    )
}

export const registerUser = async ({
    name,
    email,
    password
}) => {
    requiredString({
        name,
        email,
        password
    })

    if (password.length < 6) {
        return res.status(201).json({
            message: "password bada kar chutiye "
        })
    }


}