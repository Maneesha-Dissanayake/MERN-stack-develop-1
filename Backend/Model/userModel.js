const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true //validate
    },
    email:{
        type:String,
        required:true,
        unique:true //validate
    },
    age:{
        type:Number,
        required:true //validate
    },
    adress:{
        type:String,
        required:true //validate
    }
});
module.exports = mongoose.model("userModel", userSchema);