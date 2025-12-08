import mongoose from "mongoose";

const connectDB = async ()=>{
     try{
          const conn = await mongoose.connect(process.env.MONGO_URL||'mongodb://127.0.0.1:27017/athleteWears')
         console.log(`successfully mongoose connect `)
     }
     catch(err){
          console.log('mongoose not connect')
          process.exit(1);
     }
}

export default connectDB;