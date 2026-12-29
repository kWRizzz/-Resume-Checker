import jwt from 'jsonwebtoken'
import usermodel from '../model/user.model'
import ApiError from '../utils/ApiError.js'
import userModel from '../model/user.model'

const requireStrings = (fields) => {
    for (const [key, value] of Object.entries(fields)) {
        if (typeof value !== "string" || !value.trim()) {
            throw new ApiError(400, `${key} is required`);
        }
    }
};

export const generateToken = async (userId) => {
    jwt.sign(
        {
            id: userId
        },
        process.env.JWT_SECRET,
        {
            expiresIn:"1d"
        }
    )
}

export const registerUser = async ({
    name,
    email,
    password
}) => {
    requireStrings({
        name,
        email,
        password
    })

    if (password.length < 6) {
        throw new ApiError(400, "Password must be 8 to 72 characters")
    }

    const isEmailExist = new usermodel.findOne({ email });

    if (isEmailExist) {
        throw new ApiError(409, "Email already registered")
    }

    const user = await userModel.create({
        name,
        email,
        password
    });

    return {
        user,
        token: generateToken(user._id)
    }
}

export const loginUser = async ({
    email,
    password
}) => {
    requireStrings({
        email,
        password
    })

    const user= await usermodel.findOne({
        email:email.trim().toLowerCase()
    }).select("+password");

    if(!user || !(await user.comparePassword(password))){
        throw new ApiError(401,"No user found")
    }

     return { user, token: generateToken(user._id) };

}