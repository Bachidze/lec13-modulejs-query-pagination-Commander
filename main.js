#! /usr/bin/env node
const { Command } = require("commander");
const program = new Command();
const fs = require("fs/promises");

program
  .command("show")
  .description("show desc")
  .action(async () => {
    let readAnimalJson = await fs.readFile("animals.json", "utf-8");
    let parsedAnimalJson = JSON.parse(readAnimalJson);
    console.log(parsedAnimalJson);
  });

program
  .command("create")
  .description("create desc")
  .argument("name")
  .argument("type")
  .argument("color")
  .action(async (name, type, color) => {
    let readAnimalJson = await fs.readFile("animals.json", "utf-8");
    let parsedAnimalJson = JSON.parse(readAnimalJson);
    let lastId = parsedAnimalJson[parsedAnimalJson.length - 1]?.id || 0;
    let newObj = {
      id: lastId + 1,
      name,
      type,
      color,
    };

    parsedAnimalJson.push(newObj);
    await fs.writeFile("animals.json", JSON.stringify(parsedAnimalJson));
    console.log("written successfully");
  });

program
  .command("delete")
  .argument("id")
  .action(async (id) => {
    let readAnimalJson = await fs.readFile("animals.json", "utf-8");
    let parsedAnimalJson = JSON.parse(readAnimalJson);
    const idnex = parsedAnimalJson.findIndex((el) => el.id === Number(id));
    if (idnex === -1) {
      console.log("not found");
      return;
    }
    let deletedAnimal = parsedAnimalJson.splice(idnex, 1);
    await fs.writeFile("animals.json", JSON.stringify(parsedAnimalJson));
    console.log("animal deleted successfully", deletedAnimal);
  });



  program
    .command("find")
    .argument("id")
    .action(async (id) => {
       let readAnimalJson = await fs.readFile("animals.json", "utf-8");
        let parsedAnimalJson = JSON.parse(readAnimalJson);
        let byId = parsedAnimalJson.find((el) => el.id === Number(id));
        console.log(byId)
    })

program
  .command("update")
  .argument("id")
  .argument("name")
  .argument("type")
  .argument("color")
  .action(async (id, name, type, color) => {
    let readAnimalJson = await fs.readFile("animals.json", "utf-8");
    let parsedAnimalJson = JSON.parse(readAnimalJson);
    const index = parsedAnimalJson.findIndex((el) => el.id === Number(id));
    if (index === -1) {
      console.log("not found");
      return;
    }
    parsedAnimalJson[index] = {...parsedAnimalJson[index],name,type,color}
    await fs.writeFile("animals.json",JSON.stringify(parsedAnimalJson))
    console.log("updated successfully")
  });

program.parse();

// const http = require("http")
// const PORT = 8080
// const url = require("url")
// const queryString = require("querystring")
// const fs = require("fs/promises")

// const server = http.createServer(async (req,res) => {
//     res.writeHead(200,{"content-type":"application/json"})
//     const parsedURL = url.parse(req.url)
//     const query = queryString.parse(parsedURL.query)
//     console.log(query)
//     const readUserData = await fs.readFile("users.json","utf-8")
//     const parseUserData = JSON.parse(readUserData)

//     const readPostData = await fs.readFile("posts.json","utf-8")
//      const parsePostsData = JSON.parse(readPostData)
//    if(parsedURL.pathname === "/"){
//      return res.end("avto")
//    }else if(parsedURL.pathname === "/users"){
//     if(query.id){
//         const findUserById = parseUserData.find(el => el.id === Number(query.id))
//         if(!findUserById) {
//             return res.end("user not found")
//         }
//         return res.end(JSON.stringify(findUserById))
//     }
//     return res.end(JSON.stringify(parseUserData))
//    }else if(parsedURL.pathname === "/posts"){
//     let {page=1,take=30} = query
//     if(take > 30){
//         take = 30
//     }
//     const result = parsePostsData.slice((page-1) * take,take * page)
//     return res.end(JSON.stringify(result))
//    }
// })

// server.listen(PORT,() => {
//     console.log(`server running on http://localhost:${PORT}`)
// })

// import {sum,print} from "./utils/helper.js"

// console.log(sum(10,20))

// print("hello")
