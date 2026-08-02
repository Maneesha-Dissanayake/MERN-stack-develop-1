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
app.use("/files", express.static("file"));

mongoose.connect("mongodb+srv://admin:ZN3XTjgY.-U6dAP@cluster0.zhkgyxr.mongodb.net/")
.then(()=>{console.log("connected to database")})
.then(()=>{
    app.listen(5000);
    })
.catch((err)=>{console.log(err)});
//pass = 8fFqUxksK4uEIsJ0
//pass=ZN3XTjgY.-U6dAP

//call register Model......................................

require("./Model/Register");
const User = mongoose.model("Register");
app.post("/register",async(req,res)=>{
    const {name,email,password,phone,age} = req.body;
    try{
        await User.create({
            name,
            email,
            password,
            phone,
            age
        });
        res.send({status:"ok"});
    }catch(err){
        res.send({status:"err"});
    }
});

//call login Model........................................
app.post("/login",async(req,res)=>{
    const {email,password} = req.body;
    try{
        const user = await User.findOne({email});
        if (!user) {
            return res.json({ status: 'error', error: 'User not found' });
        }
        if (user.password == password) {
            return res.json({ status: 'ok', user: user });
        }else{
            return res.json({ status: 'error', error: 'Invalid password' });
        }
    }catch(err){
        console.log(err);
        res.status(500).json({ status: 'error', error: 'Internal server error' });
    }
});

//pdf upload........................................
const multer = require('multer');
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'file/');
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now()
        cb(null, uniqueSuffix + file.originalname);
    },
});

//Insert model for pdf........................................
require("./Model/PdfModel");
const pdfSchema = mongoose.model("pdfDetails");
const upload = multer({storage});

app.post("/uploadfile" , upload.single('pdf'), async (req, res) => {
    console.log(req.file);
const { title } = req.body;
const pdf = req.file.filename;
try {
    await pdfSchema.create({title: title, pdf: pdf});
    console.log("File uploaded successfully");
    res.send({status: 200});
}catch(err){
    console.log(err);
    res.status(500).send({status: "error", error: err.message});
 }   
});

app.get("/getfile", async (req, res) => {
    try {
        const data = await pdfSchema.find();
        res.send({status: "200", data: data});
    }catch(err){
        console.log(err);
        res.status(500).send({status: "error", error: err.message});
    }
});