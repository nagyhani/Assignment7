import { Router } from 'express';
import { createComment, findOrCreateComment, getCommentById, getNewestComments, searchComment, updateComment } from './comment.service.js';

const router = Router()

router.post("/createComment" ,async (req,res)=>{
    const comment = await createComment(req.body)

    return res.status(201).json({message: "comment created successfully", comment} )
})

router.patch("/update/:id" , async (req,res)=>{
    const result = await updateComment(req.params.id,req.body)

    return res.status(201).json({message: "comment created successfully", result})
})

router.post("/find-create" ,async (req,res)=>{
    const result = await findOrCreateComment(req.body)

    return res.status(201).json({message:"done" , result})
})

router.get("/search" , async (req,res)=>{

    const {word} = req.query

    const result = await searchComment(word)
    return res.status(200).json({message:"done" , result})
})

router.get('/newest/:postId' ,async (req,res)=>{
    const comments = await getNewestComments(req.params.postId)
    return res.status(200).json({message:"done" , comments})
})

router.get("/details/:id" , async (req,res) =>{
    const result = await getCommentById(req.params.id)
    return res.status(200).json({message:"done" , result})
})
export default router