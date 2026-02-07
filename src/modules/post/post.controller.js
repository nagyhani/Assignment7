import { Router } from 'express';
import { createPost, deletePost, getAllPostsWithDetails, getPostsWithCommentsCount } from './post.service.js';


const router = Router()

router.post("/createPost" , async (req,res)=>{
    const result = await createPost(req.body)
    return res.status(201).json({messsage:" post created succesfully" , result})
})

router.delete("/deletePost/:id" , async (req,res)=>{
    const result = await deletePost(req.params.id)

    return res.status(201).json({messsage:" post deleted succesfully" , result})
})

router.get("/postsDetails",async (req,res)=>{
    const posts = await getAllPostsWithDetails()

    return res.status(200).json({posts})
})

router.get("/comment-count",async (req,res)=>{
    const posts = await getPostsWithCommentsCount()

    return res.status(200).json({posts})

})
export default router
