const express = require('express')
const router = express.Router();

const {register,login,forgotPswd,resetPswd,getMe} = require('../controllers/authController')
const protect = require('../middlewares/auth')

router.post('/register',register);
router.post('/login',login);
router.post('/forgotPswd',forgotPswd);
router.post('/resetPswd',resetPswd);

//get access to user for me

router.get('/me',protect,getMe);

module.exports = router;