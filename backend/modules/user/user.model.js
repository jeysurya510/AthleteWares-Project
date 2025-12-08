import mongoose from "mongoose";
import bcrypt from 'bcrypt'

const userSchema = new mongoose.Schema({
     name:{
          type:String,
          required:true,
          trim:true,
          minlength: [2, "Name must be at least 2 characters"],
          maxlength: [80, "Name cannot exceed 80 characters"]
     },
     email:{
          type:String,
          required:true,
          unique: true,
          lowercase: true,
          trim: true,
          match: [/\S+@\S+\.\S+/, "Please enter a valid email"]
     },
     phone:{
          type:String,
          required:true,
          trim:true,
          unique: true,
     },
     password:{
          type:String,
         required: [true, "Password is required"],
         minlength: [6, "Password must be at least 6 characters"],
         select: false // IMPORTANT: do not return by default
     },
         role: {
      type: String,
      enum: ["SUPER_ADMIN", "ADMIN", "STAFF", "CUSTOMER"],
      default: "CUSTOMER",
      index: true
    },

    //user active or inactive
    isActive:{
     type:Boolean,
     default:true
    },
    
    //verify to email
    isVerifyemail:{
      type:String,
      default:false
    },
    //isVerifytophoneNumber
    isVerifyphone:{
      type:{
          type:String,
          default:false
      }
    },

    lastLoginAt:{
     type:Date
    },
    createdBy:{
     type:mongoose.Schema.Types.ObjectId,
     ref:'User',
     default:null
    },
     deletedAt: {
      type: Date,
      default: null
    },
    resetPasswordToken: {
  type: String,
  default: null,
},

resetPasswordExpires: {
  type: Date,
  default: null,
},

},{timestamps:true})

userSchema.pre('save',async function (next){
 if(!this.isModified('password')){
     return next()
 }

 const salt = await bcrypt.genSalt(12);
 this.password = await bcrypt.hash(this.password,salt);
 next()
})

userSchema.methods.comparePassword = async function(currentpassowd){
      await bcrypt.compare(currentpassowd,this.password)
}

UserSchema.methods.updateLoginDate = async function() {
  this.lastLoginAt = new Date();
  await this.save({ validateBeforeSave: false });
};

const User = mongoose.model('User',userSchema)

export default User;