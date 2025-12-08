import mongoose from 'mongoose'
import {
     registerSchema,
     loginSchema,
     forgotPasswordSchema,
     resetPasswordSchema,
} from './user.validation.js'
import {regsiterService,loginService,forgotPasswordService,getUserService,
resetPasswordService,updateProfileService,deleteUserService,addUserAddress,getAddressSerivce,deleteAddress
} from './user.service.js'
import {asyncHandler} from '../../core/asyncHandler.js'
import ApiResponse from '../../core/ApiResponse.js'
import ApiError from '../../core/ApiError.js' 

//register middleware

export const registerMiddle = asyncHandler(async(req,res)=>{
     const {error} = await registerSchema.validate(req.body)
     if(error){
          throw new ApiError(400,error.details[0].message);   
     }

     const user = await regsiterService(req.body)
     await ApiResponse(res,'Register successfully ',user)
})

//login middleware

export const loginMiddle = asyncHandler(async(req,res)=>{
     const {error} = loginSchema.validate(req.body)
     if(error){
          throw new ApiError(400,error.details[0].message);  
     }
     const user = await loginService(req.body)
     await ApiResponse(200,'Login successfully')
})

/**
 * 📌 GET USER PROFILE
 */
export const getProfile = asyncHandler(async (req, res) => {
  const user = await getUserService(req.user._id);
  return ApiResponse.success(res, "Profile fetched successfully", user);
});

/**
 * ✍️ UPDATE PROFILE
 */
export const updateProfile = asyncHandler(async (req, res) => {
  const user = await updateProfileService(req.user._id, req.body);

  return ApiResponse.success(res, "Profile updated successfully", user);
});

//detelet profile

export const deleteProfile = asyncHandler(async (req,res)=>{
  
   await deleteProfile(req.user._id)
  return ApiResponse.success(res, "Account deleted successfully");
})

/**
 * 📮 ADD ADDRESS
 */
export const addAddress = asyncHandler(async (req, res) => {
  const address = await addUserAddress(req.user._id, req.body);

  return ApiResponse.success(res, "Address added successfully", address);
});

/**
 * 📌 GET ALL ADDRESS
 */
export const getAddress = asyncHandler(async (req, res) => {
  const address = await getAddressSerivce(req.user._id);

  return ApiResponse.success(res, "Address fetched successfully", address);
});

/**
 * ❌ DELETE ADDRESS
 */
export const deleteAddressMiddle = asyncHandler(async (req, res) => {
  const deleted = await deleteUserService(req.params.id, req.user._id);

  return ApiResponse.success(res, "Address deleted successfully", deleted);
});

/**
 * 📮 REQUEST RESET PASSWORD
 */
export const forgotPassword = asyncHandler(async (req, res) => {
  const { error } = forgotPasswordSchema.validate(req.body);
  if (error) throw new ApiError(400, error.details[0].message);

  await forgotPasswordService(req.body.email);

  return ApiResponse.success(res, "Password reset link sent to email");
});

/**
 * 🔄 RESET PASSWORD
 */
export const resetPassword = asyncHandler(async (req, res) => {
  const { error } = resetPasswordSchema.validate(req.body);
  if (error) throw new ApiError(400, error.details[0].message);

  await resetPasswordService(req.body);

  return ApiResponse.success(res, "Password reset successfully");
});