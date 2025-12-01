const { configDotenv } = require('dotenv');
const express = require('express');
const cors = require('cors');
const connectDb = require('./config/db');
const createFirstAdmin = require('./utils/createAdmin');
const mongoose = require('mongoose');


const app = express();

configDotenv();

//connectMongoDb
connectDb()

//create mongodb regain connections

mongoose.connection.once('open',async()=>{
     try{
     
          console.log('mongodb once Regain establised')
          await createFirstAdmin();
     }catch(err){
          console.log(err.message)
     }
})

app.use(express.json()); // convert to json format
app.use(cors()) // frontend access to backend esay method
app.use(express.urlencoded({extended:true})) // form data html data covert to json data 

//static image and other files

app.use('/public',express.static('public'));

//check the server to helath for api

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: ' Server is healthy and running',
    environment: process.env.NODE_ENV
  });
});

app.get('/api/test-user',async (req,res)=>{

     const User = require('./models/User')

     const Admincount = await User.countDocuments({role:'customer'})
     const Usercount = await User.countDocuments({role:'admin'})
     const Staffcount = await User.countDocuments({role:'staff'})

     res.send({
          success:true,
          message:'Successfully done with user model',
          adminCount : Admincount,
          userCount:Usercount,
          staffCount:Staffcount,
     })

})

app.listen(process.env.PORT,()=>{
     console.log('server is Running :',process.env.PORT)
})