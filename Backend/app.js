console.log("Hi guys")
const express = require('express');
const mongoose = require('mongoose');
const app = express();
//middleware
app.use("/",(req,res, next)=>{
    res.send("it is working");
})  
mongoose.connect("mongodb+srv://admin:ZN3XTjgY.-U6dAP@cluster0.zhkgyxr.mongodb.net/")
.then(()=>{console.log("connected to database")})
.then(()=>{
    app.listen(5000);
    })
.catch((err)=>{console.log(err)});
//pass = 8fFqUxksK4uEIsJ0
//pass=ZN3XTjgY.-U6dAP