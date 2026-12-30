import usermodel from "../model/user.model";
import * as authservice from '../services/auth.service.js'
 
const cookiesOption= () => ({
    httpOnly:true,
    source:process.env.NODE_ENV === "production",
    sameSite:"lax"
})
const sendAuth=(
    res,
    status,
    {
        user,
        token
    }
)=>res
    .status(status)
    .cookie("token",token, {
        ...cookiesOption(),
        maxAge:7 * 24 * 60 * 60 * 1000,
    })
    .json({success:true,user})

export const register= async (req,res) => {
    sendAuth(res,201, await authservice.registerUser(req.body ??{}));
}

export const login=async (req,res) => {
    sendAuth(res,200,await authservice.loginUser(req.body ?? {}))
}

export const logout= async (_req,res) => {
    res.clearCookie("token",cookiesOption()).json({success:true})
}

export const getMe = (req, res) => {
  res.json({ success: true, user: req.user });
};