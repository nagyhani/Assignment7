

import { postModel } from "../../DB/models/post.model.js"
import { userModel } from "../../DB/models/user.model.js"


export const createPost = async (inputs)=>{
    const  {title , content , userId} = inputs
    const checkUser = await userModel.findByPk(userId)
    if(!checkUser){
         throw new Error('user not exists' , {cause : {status : 404}})
    }
    const post = await postModel.create(inputs)
    return post
}

export const deletePost = async (id)=>{
   
    const result = await postModel.destroy({where : {id}})
    return result
}



export const getAllPostsWithDetails = async () => {

    const posts = await postModel.findAll({
        attributes: ["id", "title"]
    })

    const result = await Promise.all(
        posts.map(async (post) => {

            const user = await post.getUser({
                attributes: ["id", "name"]
            })

            const comments = await post.getComments({
                attributes: ["id", "content"]
            })

            return {
                id: post.id,
                title: post.title,
                user,
                comments
            }
        })
    )

    return result
}

export const getPostsWithCommentsCount = async () =>{
    const posts = await postModel.findAll({ attributes: ["id", "title"] })

const result = await Promise.all(
  posts.map(async post => {
    const comments = await post.getComments()
    return {
      id: post.id,
      title: post.title,
      commentCount: comments.length
    }
  })
)

return result
}