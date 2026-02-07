import { Op } from "sequelize"
import { commentModel } from "../../DB/models/comment.model.js"
import { postModel } from "../../DB/models/post.model.js"
import { userModel } from "../../DB/models/user.model.js"

export const createComment = async(inputs)=>{
    const {userId , postId , content} = inputs
    const checkUser = await userModel.findByPk(userId)
    if(!checkUser){
         throw new Error('user not exists' , {cause : {status : 404}})
    }
     const checkPost = await postModel.findByPk(postId)
    if(!checkPost){
         throw new Error('post not exists' , {cause : {status : 404}})
    }
    const comment = await commentModel.create(inputs)

    return comment
}  

export const updateComment = async (id,inputs)=>{
     const {userId,content} = inputs

     const checkUser = await userModel.findByPk(userId)

     if(!checkUser){
          throw new Error("you are not authourized to update this comment")
     }

     const comment = await commentModel.update(inputs,{where : {id}})

     if(!comment[0]){
           throw new Error("comment not found")
     }

     return comment

}


export const findOrCreateComment = async ({ content, postId, userId }) => {

    const [comment, created] = await commentModel.findOrCreate({
        where: {
            content,
            postId,
            userId
        },
        defaults: {
            content,
            postId,
            userId
        }
    })

    return {
        comment,
        created
    }
}

export const searchComment = async (word)=>{

    const comments = await commentModel.findAndCountAll({where : {
        content : {
            [Op.like] : `%${word}%`
        }
    }})

    return comments
}


export const getNewestComments = async (postId) => {

    const checkPost = await postModel.findByPk(postId)

    if(!checkPost){
        throw new Error("post does not exist" ,{cause : {status : 404}})
    }

    const comments = await commentModel.findAll({
        where: {
            postId
        },
        order: [["createdAt", "DESC"]],
        limit: 3
    })

   

    return comments
}


export const getCommentById = async (id) =>{
    const comment = await commentModel.findByPk(id , {include : [{model:userModel} , {model:postModel}]})

    if(!comment){
        throw new Error("comment does not exist" ,{cause : {status : 404}})
    }
    return comment

    
}