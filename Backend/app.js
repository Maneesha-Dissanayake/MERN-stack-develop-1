console.log("Hi guys")
const express = require('express');
const mongoose = require('mongoose');
const app = express();
const userRouter = require('./Routes/userRoute');
const cors = require('cors');

//middleware
app.use(express.json());
app.use(cors());
app.use("/users",userRouter);

mongoose.connect("mongodb+srv://admin:ZN3XTjgY.-U6dAP@cluster0.zhkgyxr.mongodb.net/")
.then(()=>{console.log("connected to database")})
.then(()=>{
    app.listen(5000);
    })
.catch((err)=>{console.log(err)});
//pass = 8fFqUxksK4uEIsJ0
//pass=ZN3XTjgY.-U6dAP

//call register Model
require("./Model/Register");
const User = mongoose.model("Register");
app.post("/register",async(req,res)=>{
    const {name,email,password,phone} = req.body;
    try{
        await User.create({
            name,
            email,
            password,
            phone
        });
        res.send({status:"ok"});
    }catch(err){
        res.send({status:"err"});
    }
});
