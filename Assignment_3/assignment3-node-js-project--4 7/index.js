/*
q1
The Event Loop allows Node.js to handle asynchronous operations without blocking the main thread 
by continuously checking for completed tasks and executing their callbacks.

q2

libuv is a library used by Node.js to handle asynchronous I/O operations,
 the Event Loop, and the Thread Pool.


q3

Node.js uses the Event Loop and libuv to handle asynchronous operations;
 some operations are handled by the OS, while others use the Thread Pool.

q4

The Call Stack executes JavaScript code, 
the Event Queue stores callbacks waiting to run,
 and the Event Loop moves callbacks from the queue to the stack when it is empty.

q5

The Thread Pool is a group of threads used for certain heavy asynchronous operations.
 Its size can be set using UV_THREADPOOL_SIZE

q6

Node.js executes synchronous/blocking code directly and waits for it to finish,
 while asynchronous/non-blocking operations run in the background and their callbacks are handled later by the Event Loop.










*/


//q7

// import express from "express"
// import fs from "fs"
// const app = express()
// app.use(express.json())
// app.post("/user", (req, res) => {
//     const newuser = req.body;
//     fs.readFile("users.json", "utf8", (err, data) => {
//         if (err) {
//       return res.status(500).json("Error reading file")

//         }
//         const user = JSON.parse(data)

//         let test = false
//         for (let i = 0; i < user.length; i++) {
//             if (user[i].email == newuser.email) {
//                 test = true
//                 break;
//             }

//         }
//         if (test) {
//            return res.status(400).json("file is error")
//         }

//             user.push(newuser)


//         fs.writeFile("users.json", JSON.stringify(user), (err) => {
//             if (err) {
//               return res.status(500).json("Error writing file")
//             }
//             else {
//                 res.status(201).json("User added successfully")
//             }
//         })
//     })
// }).listen(3000)












// q8



// import express from "express"
// import fs from "fs"
// const app = express()
// app.use(express.json())
// app.patch("/home/:id", (req, res) => {
//     const id = Number(req.params.id)
//     const update = req.body;
//     fs.readFile("users.json", "utf8", (err, data) => {
//         if (err) {
//             return res.status(500).json("is error")
//         }
//         const user = JSON.parse(data)
//         let test = false
//         for (let i = 0; i < user.length; i++) {
//             if (user[i].id == id) {
//                 test = true
//                 if (update.name !== undefined) {
//                     user[i].name = update.name
//                 }
//                 if (update.age !== undefined) {
//                     user[i].age = update.age
//                 }
//                 if (update.email !== undefined) {
//                     user[i].email = update.email
//                 }
//                 break;
//             }
            
//         }
//         if (!test) {
//           return res.status(404).json("User not found")
//         }
//         fs.writeFile("users.json", JSON.stringify(user), (err) => {
//             if (err) {
//                 return res.status(500).json("Error writing file")
//             }
//             res.status(200).json("User updated successfully");
//         })
//     })
// }).listen(3000)


// q9 


//  import express from "express"
//  import fs from "fs"
// const app = express()
// app.use(express.json())
// app.delete("/user/:id" , (req , res)=>{
//     const id = Number(req.params.id);
//     fs.readFile("users.json" , "utf8" , (err , data)=>{
//         if(err){
//           return res.status(500).json("error")  
//         }
//         const user = JSON.parse(data)
//         let test = false
//         for (let i = 0; i < user.length; i++) {
//             if (user[i].id == id) {
//                 test = true
//               user.splice(i , 1)
//               break;
//             }
            
//         } 
//         if (!test) {
//         return res.status(404).json("User not found")
//         }
//       fs.writeFile("users.json" , JSON.stringify(user) , (err)=>{
//         if (err) {
//              return res.status(500).json("error")
//         }
//          return res.status(200).json("User deleted successfully")
//       })
    
//     })
// }).listen(3000)


// q10


//  import express from "express"
//  import fs from "fs"
// const app = express()
// app.use(express.json())

// app.get("/home/getbytename" , (req,res)=>{
//     const name = req.query.name;
//     fs.readFile("users.json" , "utf8" , (err , data)=>{
//         if (err) {
//          return res.status(500).json("error")   
//         }
//         const user = JSON.parse(data)
//         let found = false
//         for (let i = 0; i < user.length; i++) {
//             if (user[i].name == name) {
//                 found = user[i]
//                 break;
//             }
            
//         }
//         if(!found){
//             return res.status(404).json("User not found");
//         }
//            res.status(200).json(found);
//     })
// }).listen(3000)






// q11

//  import express from "express"
//  import fs from "fs"
// const app = express()
// app.use(express.json())

// app.get("/user", (req, res) => {

//     fs.readFile("users.json", "utf8", (err, data) => {

//         if (err) {
//             return res.status(500).json("Error reading file");
//         }

//         const users = JSON.parse(data);

//         res.status(200).json(users);

//     });

// }).listen(3000)


// q12


//  import express from "express"
//  import fs from "fs"
// const app = express()
// app.use(express.json())
// app.get("/user/filter", (req, res) => {

//     const minAge = Number(req.query.minAge);

//     fs.readFile("users.json", "utf8", (err, data) => {

//         if (err) {
//             return res.status(500).json("Error reading file");
//         }

//         const users = JSON.parse(data);

//         const result = [];

//         for (let i = 0; i < users.length; i++) {

//             if (users[i].age >= minAge) {

//                 result.push(users[i]);

//             }
//         }

//         res.status(200).json(result);

//     });

// }).listen(3000)


// q13


//  import express from "express"
//  import fs from "fs"
// const app = express()
// app.use(express.json())
// app.get("/user/:id", (req, res) => {

//     const id = Number(req.params.id);

//     fs.readFile("users.json", "utf8", (err, data) => {

//         if (err) {
//             return res.status(500).json("Error reading file");
//         }

//         const users = JSON.parse(data);

//         let found = false;

//         for (let i = 0; i < users.length; i++) {

//             if (users[i].id == id) {

//                 found = users[i];

//                 break;
//             }
//         }

//         if (!found) {
//             return res.status(404).json("User not found");
//         }

//         res.status(200).json(found);

//     });

// }).listen(3000)
