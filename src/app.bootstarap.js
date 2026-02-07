import express from "express"
import { DBconnection, DBSync } from "./DB/connection.js"
import { commentRouter, postRouter, userRouter } from "./modules/index.js"


 const bootstrap = async ()=>{
    const app = express()
    const port = 3000

    app.use(express.json())

    await DBconnection()
    await DBSync()

    app.use("/user" , userRouter)
    app.use("/comment" ,commentRouter)
    app.use("/post" , postRouter)


    app.use("{/*dummy}" ,(req,res)=>{
       return res.status(500).json({message:"invalid routing"})
        
    })

    app.use((error ,req,res,next)=>{
        const status = error?.cause?.status || 500
        return res.status(status).json({message: error.message,
            error,
            stack : error.stack
        })
    })

    app.listen(port,()=>{
        console.log("app connected to port" , port);
        
    })
}


export default bootstrap