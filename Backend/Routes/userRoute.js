const express = require('express');
const router = express.Router();

//Insert model
const user = require('../Model/userModel');

//insert controller
const usercon = require('../Controllers/usercon');

// Define routes
router.get('/',usercon.getAllUsers);
router.post('/',usercon.insertUser);
router.get('/:id',usercon.getById);
router.put('/:id',usercon.updateUser);
router.delete('/:id',usercon.deleteUser); 

// Export the router
module.exports = router;
