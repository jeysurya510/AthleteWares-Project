const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Generate Token Function
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_TOKEN, {
    expiresIn: process.env.JWT_EXPIREY,
  });
};

// ====================== REGISTER ======================
const register = async (req, res) => {
  try {
    const { name, username, email, phone, password } = req.body;

    // 1. Validate
    if (!name || !username || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // 2. Duplicate user check
    const userCheck = await User.findOne({
      $or: [
        { username: username.toLowerCase() },
        { phone },
        { email: email.toLowerCase() },
      ],
    });

    if (userCheck) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // 3. Create new user
    const user = await User.create({
      name,
      username: username.toLowerCase().trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      password,
    });

    // 4. Generate token
    const token = generateToken(user._id);

    return res.status(201).json({
      success: true,
      message: "Registered Successfully",
      token,
      user,
    });
  } catch (err) {
    console.log(err.message);
  }
};

// ====================== LOGIN ======================
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email & Password required",
      });
    }

    // 2. Find user
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email",
      });
    }

    // 3. Password compare
    const isCheckPswd = await user.matchPassword(password);

    if (!isCheckPswd) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    // 4. Token generate
    const token = generateToken(user._id);

    return res.status(200).json({
      success: true,
      message: "Login Successfully",
      token,
    });
  } catch (err) {
    console.log(err.message);
  }
};

// ====================== FORGOT PASSWORD ======================
const forgotPswd = async (req, res) => {
  try {
    const { email } = req.body;

    // 1. Check email
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email",
      });
    }

    // 2. Find user
    const findUser = await User.findOne({ email });

    if (!findUser) {
      // security: don't reveal user exists/doesn't exist
      return res.status(200).json({
        success: true,
        message: "If your email exists, an OTP will be sent",
      });
    }

    // 3. Generate 6-digit OTP
    const genOtp = Math.floor(100000 + Math.random() * 900000).toString();

    // 4. Set expiry 10 minutes
    const validTime = Date.now() + 10 * 60 * 1000;

    findUser.resetPasswordToken = genOtp;
    findUser.resetPasswordExpire = validTime;

    await findUser.save();

    // 5. Return OTP for development mode only
    return res.status(200).json({
      success: true,
      message: "OTP generated",
      OTP: process.env.NODE_ENV === "development" ? genOtp : undefined,
    });
  } catch (err) {
    console.log(err.message);
  }
};

// ====================== RESET PASSWORD ======================
const resetPswd = async(req,res)=>{
     try{
          const{email,genOtp,newPassword} = req.body;

          if(!email||!genOtp||!newPassword){
               return res.status(400).json({
                    success:false,
                    message:'Please provide email, reset token and new password'
               })
          }

          
          const user = await User.findOne({
               email,
               resetPasswordToken:genOtp,
               resetPasswordExpire:{$gt:Date.now()}
          })

          if(!user){
               return res.status(400).json({
                    success:false,
                    message:'invaild or expire reset token'
               })
          }

          user.password = newPassword;
          user.resetPasswordToken=undefined;
          user.resetPasswordExpire=undefined;

          await user.save();

          const token = generateToken(user._id);

          await res.status(200).json({
               success:true,
               message:'Successfully created reset password',
               data:user,
               token,
          })

     }
     catch(err){
          console.log(err.message)
     }
}

// ====================== GetMe ======================

const getMe = async(req,res)=>{
     try{
          const user = await User.findById(req.user.id);

          res.status(200).json({
               success:true,
               data:user,
               message:'Get for your details'
          })
     }catch(err){
          console.log(err.message)
     }
}

module.exports={register,login,forgotPswd,resetPswd,getMe};