import { Sequelize} from "sequelize";

export const connection = new Sequelize("social_media_app" , "root" , "root" , {
    host : "localhost" ,
    dialect : "mysql"
} )

export const testconnection = async()=>{
    connection.authenticate()
  .then(()=>{
    console.log("db is connected sucsessfuly");
    
  }).catch((error)=>{
    console.log(error);
    
  })
}

export const syncdatabase = async ()=>{
    try {
        await connection.sync({
            alter : false ,
            force : false
        })

    } catch (error) {
        console.log(error);
        
    }
}
