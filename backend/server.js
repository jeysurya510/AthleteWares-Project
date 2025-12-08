import http from 'http'
import app from './app.js'
import dotenv from 'dotenv'
import connectDB from './config/db.js'

//connect to database in mongoDB
connectDB()
//config to dotenv 
dotenv.config()

const server =  http.createServer(app)

server.listen(5000||process.env.PORT,()=>{
     console.log(`server connect to port ${process.env.PORT}`)
})
