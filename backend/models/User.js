const mongoose = require('mongoose');
const bcrypt = require('bcrypt')

const userSchema = new mongoose.Schema({
     name:{
          type:String,
          required:[true,'Please add a name'],
          trim:true,
          maxLenght:[50,'Name cannot exceed 50 characters']
     },
     username:{
          type:String,
          required:[true,'Please add a username '],
          unique:true,
          lowercase:true,
          minLength:[3,'Username must be at least 3 characters'],
          maxlength:[30,'Username cannot exceed 30 characters'],
          trim:true,
          match: [/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers and underscores']
         },

     password:{
          type:String,
          required:[true,'Please enter correct password'],
          select:false,
     },
     email:{
          type:String,
          required:[true,'Please add a email'],
          unique:true,
          lowercase:true,
          match:[
                /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/
               ,'Please enter correct a valid'
          ]
     },
     phone:{
          type:String,
          unique:true,
          require:[true,'Please enter a phone number'],

     },
     role: {
     type: String,
     enum: ['customer', 'admin', 'staff'],
     default: 'customer' 
     },
     avatar:{
     type:String,
     default:'',
     },
     isActive:{
        type: Boolean,
        default: true
     },
     lastLogin:{
          type:Date,
     },
  resetPasswordToken: String,
  resetPasswordExpire: Date

},{timestamps:true});

userSchema.pre('save',async function(next){
     if(!this.isModified('password')){
          next();
     }
     const salt = await bcrypt.genSalt(12)
     this.password = await bcrypt.hash(this.password,salt);

     userSchema.methods.matchPassword = async function(enteredPassword){
        return await bcrypt.compare(enteredPassword,this.password)
     }

     userSchema.methods.updateLastLogin = async function(){
          this.lastLogin = new Date();
          await this.save();
     }
})

module.exports = mongoose.model('User',userSchema);