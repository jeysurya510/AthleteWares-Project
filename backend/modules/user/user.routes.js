import express from 'express'
import {registerMiddle,
     loginMiddle,
     getProfile,
     updateProfile,
     deleteProfile,addAddress,getAddress,deleteAddressMiddle,forgotPassword,resetPassword} from './user.controller.js'
import { authMiddleware } from "../../middlewares/auth.js";  

const router = express.Router()

router.post('/register',registerMiddle);

router.post('/login',loginMiddle);

router.post('/forgot-password',forgotPassword);

router.post('/reset-password',resetPassword)

router.get('/profile',authMiddleware,getProfile);

router.put('/update-profile',authMiddleware,updateProfile);

router.delete('/delete-profile',authMiddleware,deleteProfile);

router.post('/add-address',authMiddleware,addAddress);

router.get('/address',authMiddleware,getAddress);

router.delete('/address/:id',authMiddleware,deleteAddressMiddle);

export default router;

