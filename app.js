const dns = require('node:dns');
dns.setServers(['8.8.8.8','8.8.4.4']);
require('dotenv').config();
const connectDB = require('./db/connect')
const express = require('express')
const app = express();
const tasks = require('./routes/tasks')
const notFound = require('./middleware/not-found')
const errorHandlerMiddleWare = require('./middleware/error')

//const port = 3000
const port = process.env.PORT || 3000
//middleware
app.use(express.static('./public'))
app.use(express.json())
//routes
app.get('/hello',(req,res)=>{
res.send('Task Manager App')
})
app.use('/api/v1/tasks',tasks)
app.use(notFound)
app.use(errorHandlerMiddleWare)
const start = async()=>{
    try{
       // await connectDB()
       await connectDB(process.env.MONGO_URI);
        app.listen(port,console.log(`server is listening on port${port} ...`))
    }
    catch(error){
        console.log(error)
    }
}
start()
//app.listen(port,console.log(`server is listening on port ${port}....`))