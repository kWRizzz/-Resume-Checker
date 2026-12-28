import usermodel from "../model/usermodel";


const login= async (req,res) => {
    try {
        const {name,email,password}= req.body()
        if(!name || !email || !password){
            return res.status(201).json({
                message:'enter all credentials'
            })
        }
        if(password.length<6){
            return res.status(201).json({
                message:"password bada kar chutiye "
            })
        }

    } catch (error) {
        console.log(error.message)
        res.status(201).json({
            message:`${error}`
        })
    }
}