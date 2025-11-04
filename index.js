import http from "http";
import userController from "./controller/userController/user.js";
const PORT = 3000;
const server = http.createServer((req, res) => {
    userController(req,res);
});


server.listen(PORT,()=>{
    console.log(`server is listening on ${PORT}`);
})



