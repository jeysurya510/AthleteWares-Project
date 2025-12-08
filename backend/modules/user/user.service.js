import User from './user.model.js'
import bcrypt from 'bcrypt'
import crypto from 'crypto'
import jwt from 'jsonwebtoken'
import Address from './address.model.js'


//create token

function createToken(id){
    return jwt.sign(
      {id:id},process.env.JWT_SECRET,{expiresIn:process.env.TOKEN_EXPIRE}
    )
}


  //register services
export const regsiterService = async(data)=>{
   
 const {name,email,phone,password} = data

 const checkEmailorPhone = await User.findOne({$or:[{email:email},{phone:phone}]})

 if(checkEmailorPhone){
  return {
    success:false,
    message:'Already used to email or phone'
  }
 }

 const hashpassword = await bcrypt.hash(password,12)

 const user = await User.create({
  name,
  email,
  phone,
  password:hashpassword,
 })

 const token =  createToken(user._id);

 return{
  success:true,
  message:"Regsiter Successfully created!!",
  data:{
    token,
    user
  }
 }

}

//login to user

export const loginService = async(data)=>{
  const {emailorPhone,password} = data

  const checkEmailorPhone = await User.findOne({$or:[{email:emailorPhone},{phone:emailorPhone}]}).select('+password')

  if(!checkEmailorPhone){
    return{
      success:false,
      message:"Invalid login credentials"
    }
  }

  const verifyPassword = await bcrypt.compare(checkEmailorPhone.password,password)
 
   if(!verifyPassword){
    return{
      success:false,
      message:'Invaild a password'
    }
   }

   const token =  createToken(checkEmailorPhone._id);
   checkEmailorPhone.updateLoginDate();
   return{
    success:true,
    message:"User login successfully!!!",
    data:{
      checkEmailorPhone,
      token
    }
   }

}

//forgot password service

export const forgotPasswordService = async(emailId)=>{
  const {email} = emailId

  const user = await User.findOne({email});

  if(!user){
    return{
      success:false,
      message:'invaild email'
    }
  }

  const resetToken = crypto.randomBytes(20).toString('hex')
  const tokenExprire = Date.now() + 10 * 60 *1000

  user.resetPasswordToken = resetToken;
  user.resetPasswordExpires = tokenExprire
  await user.save()

  return{
    success:true,
    message:'Password reset token generated',
    data:{
      resetToken
    }
  }
}

//resetPassword

export const  resetPasswordService = async({token,newPassowrd})=>{
  const updatePasswordUser = await User.findOne({
    resetPasswordToken:token,
    resetPasswordExpires:{$gt:Date.now()}
  })

   if (!updatePasswordUser) {
      return { success: false, message: "Token expired or invalid" };
    }

    updatePasswordUser.password=newPassowrd
    updatePasswordUser.resetPasswordToken=null;
    updatePasswordUser.resetPasswordExpires=null;
    
    await updatePasswordUser.save()

     return {
      success: true,
      message: "Password updated successfully"
    };
}

//updateProfile service
export const updateProfileService =  async(userid,data)=>{
  const updateProfileUser = await User.findByIdAndUpdate(userid,data,{
    new:true
  }).select('+password')

  if(!updateProfileUser){
    return{
      success:false,
      message:"user not found"
    }
  }
      return {
      success: true,
      message: "Profile updated successfully",
      data:{updateProfileUser} 
    };
}

//delete user service

export const  deleteUserService = async(userId)=>{
   await User.findByIdAndUpdate(userId, {
      deletedAt: new Date()
    });

    return {
      success: true,
      message: "Account deleted successfully"
    };
}

//add adderss service

export const addUserAddress = async(userId,data)=>{
  if(data.isDefault){
     await Address.updateMany({ user: userId }, { isDefault: false });
  }
  const address = await Address.create({
    ...data,
    user:userId
  })

      return {
      success: true,
      message: "Address added successfully",
      data: address
    };
}

//getAddress Service
export const getAddressSerivce = async(userId)=>{
   const addressList = await Address.find({ user: userId });

    return {
      success: true,
      message: "Address list fetched",
      data: addressList
    };
}

//deleteAddress Service

export const deleteAddress = async(userId,addressId)=>{
 await Address.findByIdAndDelete({_id:addressId,user:userId})

      return {
      success: true,
      message: "Address deleted"
    };
}

export const getUserService = async (userId)=>{
  const user = await User.findById({_id:userId}).select('-password -resetPasswordToken -resetPasswordExpires')
  if(!user){
    return{
      success:false,
      message:'Not found user'
    }
  }

  const address = await Address.findById({user:userId})
  
  return {
    success: true,
    message: "Profile fetched successfully",
    data: {
      user,
      address
    }
  };

}


