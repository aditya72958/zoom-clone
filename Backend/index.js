import express from "express";
import userRouter from "./routes/user.routes.js";
import meetingRouter from "./routes/meeting.routes.js";
import connection from "./config/db.js";
import { registerUser } from "./controllers/user.controller.js";
const app = express();

app.use(express.json())
app.use("/users",userRouter);
app.use("/meetings",meetingRouter);

app.post("/register",registerUser)

app.use("/dashboard",(req,res,next)=>{
  console.log("Dashboard of app");
  next();
})
app.use("/dashboard",(req,res,next)=>{
  console.log("Dashboard of app instructions");
  next();
})
app.get("/dashboard",(req,res)=>{
  res.send("DASHBOARD");
  console.log("Dashboard of app get");
})
app.use("/",(req,res,next)=>{
  console.log("uses of app.use as an middleware1");
  next();
})
app.use("/",(req,res,next)=>{
  console.log("uses of app.use as an middleware2");
  next();
})
app.get('/', (req, res) => {
  res.send('Hello World!');
  console.log("get request");
});
app.post('/', (req, res) => {
  let age=req.query.age;
  let name=req.body.name;
  res.send('Hello Aditya');
  console.log("post rquest");
  console.log(name);
  console.log(age);
});
app.use("/",(req, res) => {
  res.status(404).send('not found');
});
const start=()=>app.listen(8080,()=>{
    console.log("server is listening in port 8080");
});
const startServer=async()=>{
  try{
    await connection();
    start();
  }catch(err){
    throw err;
  }
}
startServer();