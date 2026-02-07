import { userModel } from "../../DB/models/user.model.js"

export const signup = async (inputs)=>{
    const {name , email , password, role} = inputs
    const checkEmail = await userModel.findOne({where : {email}})
    if(checkEmail){
        throw new Error('Email already exists' , {cause : {status : 409}})
    }
    const result = await userModel.create(inputs)
    return result
}


export const updateUser = async (id,inputs)=>{
   const result = await userModel.update(inputs,{where :{id} , validate : false})
   if(!result[0]){
     throw new Error('user not exists' , {cause : {status : 404}})
   }
   return result

}

export const getUserByEmail = async (email)=>{
    const result = await userModel.findOne({where :{email}})

    if(!result){
         throw new Error('user not exists' , {cause : {status : 404}})
    }
    return result
}


export const getUSerById = async (id)=>{
    const result = await userModel.findByPk(id,{attributes : {exclude : ["role"]}})

    if(!result){
          throw new Error('user not exists' , {cause : {status : 404}})
    }

    return result
} 