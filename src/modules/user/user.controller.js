import { Router } from "express";
import { getUserByEmail, getUSerById, signup, updateUser } from "./user.service.js";

const router = Router()

router.post("/signup" , async(req,res)=>{
    const user = await signup(req.body)
    return res.status(201).json({message: "user created successfully" , user})
})

router.put("/:id" , async (req,res)=>{

    const user = await updateUser(req.params.id , req.body)
     return res.status(201).json({message: "done" , user})
})

router.get("/by-eamil/:email", async (req,res)=>{
    const user = await getUserByEmail(req.params.email)
    return   res.status(200).json({message: "done" , user})
})

router.get("/:id", async (req,res)=>{
    const user = await getUSerById(req.params.id)
    return   res.status(200).json({message: "done" , user})
})




export default router