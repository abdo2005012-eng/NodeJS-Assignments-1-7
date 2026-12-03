import { usermodel } from "../../DB/models/users.js"

export const creatuser = async (data) => {
    const isexist = await usermodel.findOne({
        where: {
            email: data.email
        }
    })
    if (isexist) {
        throw new Error("email is already existed")
    }
    const user = await usermodel.build(data)
    await user.save()
    return user;
}

export const createOrUpdateUser  = async(id , data)=>{
const user =await usermodel.findByPk(id)
if(user){
   await user.update(data , {
    validate : false
   })
   return user;
}
else{
    const newuser = usermodel.create({
        id:id,
        ...data
    },{
        validate : false
    })
return newuser;
}

}

export const getUserByEmail = async(email)=>{
    const user = usermodel.findOne({
        where : {
            email : email   
        }
    })
    return user ;
}

export const getUserById = async (id) => {

    const user = await usermodel.findByPk(id, {
        attributes: {
            exclude: ["role"]
        }
    })

    return user
}
