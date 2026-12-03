// import express from 'express';
// import sql from 'mysql2/promise';
// const app = express();
// const connectDB=async()=>{
//   try{

//       const conniction =   sql.createPool ({
//           host: "localhost",
//           port: 3306,
//           user: "root",
//           password: "root",
          
//         })
//         console.log("DB connection succsesfully ")
//         return conniction
//     }
//     catch(err){console.log("DB connection failed ",err);
//     }
// }
// const conniction = await connectDB()
// await conniction.query("CREATE DATABASE IF NOT EXISTS anas ")
// await conniction.query("USE ")
// await conniction.query("CREATE TABLE IF NOT EXISTS Visits ( visitID  int , customerID int   ) ")
// await conniction.query("CREATE TABLE IF NOT EXISTS Transactions (transactionID int, amount int ,visitID  int )")

// app.use(express.json())
// app.get("/app", async (  req, res) => {
//  const a=   await conniction.query("SELECT customerID , COUNT(visitID) FROM Visits LEFT JOIN  Transactions ON Transactions.visitID = Visits.visitID WHERE Transactions.amount IS NULL  GROUP BY customerID ")
// const b = JSON.stringify(a)
// res.end(b)
// })
