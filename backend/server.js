import express from 'express'
import { configDotenv } from 'dotenv'
import cors from 'cors'


configDotenv()

const app= express()

app.use(express.json())
app.use(express.urlencoded({
    extended:true
}))
app.use(cors())

app.get('/health',(req,res)=>{
    res.send("ess");
})

const PORT= process.env.PORT || 3000

app.listen(PORT,()=>{
    console.log();
})
