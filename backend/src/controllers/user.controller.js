import usermodel from "../model/user.model";


const register= async (req,res) => {
    try {
        const {name,email,password}= req.body()
        if(!name || !email || !password){
            return res.status(201).json({
                message:'enter all credentials'
            })
        }


        const isEmailExist= new usermodel.findOne({email})

        if(isEmailExist)return res.status(300).json({
            message:"user is exited "
        })

        

    } catch (error) {
        console.log(error.message)
        res.status(201).json({
            message:`${error}`
        })
    }
}