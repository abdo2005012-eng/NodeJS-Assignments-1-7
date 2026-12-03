import { PostModel } from "../../DB/models/post.js";
import { usermodel } from "../../DB/models/users.js"
import { commentmodel } from "../../DB/models/comment.js"
export const creatnewpost = async (data) => {
    try {
        const post = new PostModel(data)
        await post.save()
        return post
    } catch (error) {
        console.log(error)
        throw error
    }
}
export const deletebyid = async(id )=>{
    const user = await PostModel.findByPk(id)
    if (!user) {
        throw new Error("user not founded")
    }
  await PostModel.destroy({
    where :{
        id: id
    }
  })
  return {
    user
}
}
export const getall = async()=>{
    const user = await PostModel.findAll({
        attributes : ["id" , "title"],
        include :[
            {
                model : usermodel,
                attributes :["id" , "name"]
            },{
                model : commentmodel ,
                attributes:["id" , "content"]
            }
        ]
    })
    return user;
}
