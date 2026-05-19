{/*const dns = require('node:dns');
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
//app.listen(port,console.log(`server is listening on port ${port}....`))*/}
//console.log('store-api')
const dns = require('node:dns');
dns.setServers(['8.8.8.8','8.8.4.4']);
require('dotenv').config()
//async errors
const express = require('express')
const app = express()
const connectDB = require('./db/connect')
const productsRouter = require('./routes/products')
const notFoundMiddleware  = require('./middleware/not-found')
const errorMiddleware = require('./middleware/error')

//middleware
app.use(errorMiddleware)
app.use(express.json())
//routes
app.get('/',(req,res)=>{
    res.send('<h1>Store Api</h1><a href="/api/v1/products">products route</a>')
})
app.use('/api/v1/products',productsRouter)
//product route
app.use(notFoundMiddleware)
app.use(errorMiddleware)

const port = process.env.PORT || 3000
const start = async ()=>{
    try{
        //connectDB
        await connectDB(process.env.MONGO_URI)
        app.listen(port,console.log(`server is listening port ${port}....`))
    }catch(error){
        console.log(error)
    }
}
start()




































{/*const dns = require('node:dns');
dns.setServers(['8.8.8.8','8.8.4.4']);
require('dotenv').config()
const express = require('express')
const app = express()
const connectDB = require('./db/connect')
const notfound = require('./middleware/not-found')
const error = require('./middleware/error')
//middleware
app.use(express.json())
//routes
app.get('/',(req,res)=>{
    res.send('<h1>store-api</h1><a href="/api/v1/products">products api</a>')
})
//product route
app.use(notfound)
app.use(error)
const port = process.env.PORT || 3000
const start = async ()=>{
try{
    await connectDB(process.env.MONGO_URI)
    app.listen(`server is listening is port ${3000}`)
}catch(error){
    console.log(error)
}
}
start()*/}