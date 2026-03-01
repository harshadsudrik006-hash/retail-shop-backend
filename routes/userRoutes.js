const express  = require('express');
const router = express.Router();

const 
{
    register,
    login,
    getAllUsers
} = require('../controllers/userController');

//POST : Register user
router.post('/register', register);

//POST : Login user
router.post('/login', login);

//GET : Get all user
router.get('/', getAllUsers);

module.exports = router;
