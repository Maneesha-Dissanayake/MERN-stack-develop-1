const user = require('../Model/userModel');
//Display all users
const getAllUsers = async (req, res,next) =>{
    let users;
    try{
        users = await user.find();
    }catch(err){
        console.log(err);
    }
    //if users is not found
    if(!users){
        return res.status(404).json({message:"No users found"});
    }
    //Display all users
    return res.status(200).json({users});
};
//insert user
const insertUser = async (req,res,next) =>{
    const {name,email,age,adress} = req.body;
    let users;
    try{
        users = new user({name,email,age,adress});
        await users .save();
    }
    catch(err){
        console.log(err);
    }
    //if user is not created
    if(!users){
        return res.status(404).json({message:"Unable to create user"});
    }
    return res.status(200).json({users});
};
//get by id
const getById = async (req,res,next) =>{
    const id = req.params.id;
    let users;
    try{
        users = await user.findById(id);
    }catch(err){
        console.log(err);
    }
    //if user is not found
    if(!users){
        return res.status(404).json({message:"No user found"});
    }
    return res.status(200).json({users});
};
//update user details
const updateUser = async (req,res,next) =>{
    const id = req.params.id;
    const {name,email,age,adress} = req.body;
    let users;
    try{
        users = await user.findByIdAndUpdate(id,{name,email,age,adress});
        users = await users.save();
    }catch(err){
        console.log(err);
    }
    //if user is not updated
    if(!users){
        return res.status(404).json({message:"Unable to update user"});
    }
    return res.status(200).json({users});
};
//delete user
const deleteUser = async (req,res,next) =>{
    const id = req.params.id;
    let users;
    try{
        users = await user.findByIdAndDelete(id);
    }catch(err){
        console.log(err);
    }
    //if user is not deleted
    if(!users){
        return res.status(404).json({message:"Unable to delete user"});
    }
    return res.status(200).json({message:"User deleted successfully"});
};
exports.getAllUsers = getAllUsers;  
exports.insertUser = insertUser;
exports.getById = getById;
exports.updateUser = updateUser;
exports.deleteUser = deleteUser;