const mongoose = require('mongoose');

const regiSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true //validate
    },
    email:{
        type:String,
        required:true,
        unique:true //validate
    },
    password:{
        type:String,
        required:true //validate
    },
    phone:{
        type:Number,
        required:true //validate
    },
    age:{
        type:Number,
        required:true //validate    
}
});
module.exports = mongoose.model("Register", regiSchema);