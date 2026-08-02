const mongoose = require('mongoose');

const pdfSchema = new mongoose.Schema({
    pdf:{
        type:String,
        required:true //validate
    },
    title:{
        type:String,
        required:true,
        unique:true //validate
    },
});
module.exports = mongoose.model("pdfDetails", pdfSchema);