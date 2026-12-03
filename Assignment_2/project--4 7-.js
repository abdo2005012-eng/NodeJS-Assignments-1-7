// const path = require("path");
// const fs = require("fs");

// //q1

// function logFileInfo() {
//     console.log({
//         File: __filename,
//         Dir: __dirname
//     });
// }

// logFileInfo();


// //q2
// function gitfilename(filepath){
// return path.basename( filepath)

// }
// console.log(gitfilename("/user/files/report.pdf" ));

// //q3


// function build_apath(file_path){
// return path.format(file_path)
// }
// console.log(build_apath( {dir: "/folder", name: "app", ext: ".js"}));

// // q4

// function  file_extension(filepath){
// return path.extname(filepath)
// }
// console.log(file_extension("/docs/readme.md"));

// //q5
// function  parses(filepath){
// return path.parse(filepath)
// }
// console.log(parses("/docs/readme.md"));

// // q6
// function  isabsolute(filepath){
// return path.isAbsolute(filepath)
// }
// console.log(isabsolute( "/home/user/file.txt" ));

// //q7

// function  join(...segments){
// return path.join(...segments)
// }
// console.log(join( "src", "components", "App.js" ));


// // q8

// function  resolves (file){
// return path.resolve(file)
// }
// console.log(resolves("./index.js"));

// //q9

// function  joins(path1 , path2){
// return path.join(path1 , path2)
// }
// console.log(joins( "/folder1" , "folder2/file.txt "));

// //q10


// function deleteFile(filePath) {

//     fs.unlink(filePath, (err) => {

//         if (err) {
//             console.log(err.message);
//             return;
//         }

//         console.log(`${path.basename(filePath)} is deleted.`);
//     });

// }

// deleteFile("./file.txt");


//q11


// function createFolder(folderName) {
//     fs.mkdirSync(folderName);

//     console.log("Success");
// }

// createFolder("./MyFolder");

//q12


// import EventEmitter from "events";

// const emitter = new EventEmitter();

// emitter.on("start", () => {
//     console.log("Welcome event triggered!");
// });

// emitter.emit("start");



// //q13

// emitter.on("login", (username) => {
//     console.log(`User logged in: ${username}`);
// });

// emitter.emit("login", "Ahmed");


// //q14



// function readFile(filePath) {

//     const data = fs.readFileSync(filePath, "utf8");

//     console.log(data);
// }

// readFile("./notes.txt");




// //q15




// function saveFile(path, content) {

//     fs.writeFile(path, content, (err) => {

//         if (err) {
//             console.log(err.message);
//             return;
//         }

//         console.log("Saved Successfully");
//     });

// }

// saveFile("./async.txt", "Async save");


//q16


// function checkFolder(folderPath) {

//     return fs.existsSync(folderPath);
// }

// console.log(checkFolder("./notes.txt"));


// q17

    // We didn't cover the `os` module.



//18


// const stream = fs.createReadStream("./big.txt", "utf8");

// stream.on("data", (chunk) => {

//     console.log(chunk);

// });

//q19

// const readStream = fs.createReadStream("./source.txt");

// const writeStream = fs.createWriteStream("./dest.txt");

// readStream.pipe(writeStream);

// q20 


// import zlib from "zlib";

// const readableStream = fs.createReadStream("notes.txt");
// const writableStream = fs.createWriteStream("source.txt");

// const gzip = zlib.createGzip();

// readableStream.pipe(gzip).pipe(writableStream);

// console.log("File compressed!");

//q21

import http from "http";
import fs from "fs";

http.createServer((req, res) => {

    const { url, method } = req;

    if (url == "/user" && method == "POST") {

        let data = "";

        req.on("data", (chunk) => {
            data += chunk;
        });

        req.on("end", () => {

            data = JSON.parse(data);

            fs.readFile("./user.json", "utf8", (err, users) => {

                users = JSON.parse(users);

                let found = false;

                for (let i = 0; i < users.length; i++) {

                    if (users[i].email == data.email) {
                        found = true;
                    }

                }

                if (found) {

                    res.write("Email already exists.");
                    res.end();

                } else {

                    users.push({
                        id: users.length + 1,
                        name: data.name,
                        age: data.age,
                        email: data.email
                    });

                    fs.writeFile("./user.json", JSON.stringify(users), (err) => {

                        if (err) {
                            res.write("Error");
                            res.end();
                            return;
                        }

                        res.write("User Added");
                        res.end();

                    });

                }

            });

        });

    } else {

        res.write("Not Found");
        res.end();

    }

}).listen(3000, () => {
    console.log("Server running on port 3000");
});




//q22


// import http from "http";
// import fs from "fs";

// http.createServer((req, res) => {

//     const { url, method } = req;

//     if (url.startsWith("/user/") && method == "PATCH") {

//         const id = Number(url.split("/")[2]);

//         let data = "";

//         req.on("data", (chunk) => {
//             data += chunk;
//         });

//         req.on("end", () => {

//             data = JSON.parse(data);

//             fs.readFile("./user.json", "utf8", (err, users) => {

//                 users = JSON.parse(users);

//                 let found = false;

//                 for (let i = 0; i < users.length; i++) {

//                     if (users[i].id == id) {

//                         found = true;

//                         if (data.name) {
//                             users[i].name = data.name;
//                         }

//                         if (data.age) {
//                             users[i].age = data.age;
//                         }

//                         if (data.email) {
//                             users[i].email = data.email;
//                         }
//                     }
//                 }

//                 if (!found) {

//                     res.write("User ID not found.");
//                     res.end();

//                 } else {

//                     fs.writeFile("./user.json", JSON.stringify(users), () => {

//                         res.write("User updated successfully.");
//                         res.end();

//                     });

//                 }

//             });

//         });

//     }

// }).listen(3000);



//q23


// import http from "http";
// import fs from "fs";

// http.createServer((req, res) => {

//     const { url, method } = req;

//     if (url.startsWith("/user/") && method == "DELETE") {

//         const id = Number(url.split("/")[2]);

//         fs.readFile("./user.json", "utf8", (err, users) => {

//             users = JSON.parse(users);

//             let found = false;

//             for (let i = 0; i < users.length; i++) {

//                 if (users[i].id == id) {

//                     users.splice(i, 1);

//                     found = true;

//                     break;
//                 }
//             }

//             if (!found) {

//                 res.write("User ID not found.");
//                 res.end();

//             } else {

//                 fs.writeFile("./user.json", JSON.stringify(users), () => {

//                     res.write("User deleted successfully.");
//                     res.end();

//                 });

//             }

//         });

//     }

// }).listen(3000);



//q24

// import http from "http";
// import fs from "fs";

// http.createServer((req, res) => {

//     const { url, method } = req;

//     if (url == "/user" && method == "GET") {

//         fs.readFile("./user.json", "utf8", (err, users) => {

//             res.write(users);
//             res.end();

//         });

//     }

// }).listen(3000);

// q25

// import http from "http";
// import fs from "fs";

// http.createServer((req, res) => {

//     const { url, method } = req;

//     if (url.startsWith("/user/") && method == "GET") {

//         const id = Number(url.split("/")[2]);

//         fs.readFile("./user.json", "utf8", (err, users) => {

//             users = JSON.parse(users);

//             let found = false;

//             for (let i = 0; i < users.length; i++) {

//                 if (users[i].id == id) {

//                     res.write(JSON.stringify(users[i]));
//                     res.end();

//                     found = true;
//                     break;
//                 }
//             }

//             if (!found) {

//                 res.write("User ID not found.");
//                 res.end();

//             }

//         });

//     }

// }).listen(3000);
