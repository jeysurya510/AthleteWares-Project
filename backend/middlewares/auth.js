const jwt = require('jsonwebtoken')
const User = require('../models/User')

const protect = async(req,res,next)=>{

try{
     let token;

     if(req.headers.authorization && req.headers.authorization.startWith('Bearer')){
          token = req.headers.authorization.split(" ")[1];
     }

     if(!token){
        return res.status(401).json({
          success:false,
          message:'No token, authorization denied'
        })
     }

     const jwtToenVerify = await jwt.verify(token,process.env.JWT_TOKEN)

     if(!jwtToenVerify){
          return res.status(400).json({
               success:true,
               message:'Not authorized to access this route',

          })
     }

     req.user = await User.findById(jwtToenVerify.id);

     if(!req.user){
          return res.status(401).json({
            success:false,
            message:'User not found'
          })
     }
     if(!req.user.isActive){
          return res.status(401).json({
               success:false,
               message:'User is Inacive'
          })
     }

     next()


}catch(err){
     console.log(err.message)
     return res.status(401).json({
          success:false,
          message:'Invaild to token'
     })
}

}

module.exports = protect;