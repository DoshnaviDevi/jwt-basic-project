
const dns = require('node:dns');
dns.setServers(['8.8.8.8','8.8.4.4']);
//require('dotenv').config({path:require('path').resolve(__dirname,'./.env')});
//const dns = require('node:dns');
//dns.setServers(['8.8.8.8','8.8.4.4']);
require('dotenv').config()
const connectDB = require('./db/connect');
const Product = require('./models/product');
const jsonProducts = require('./products.json')
const start = async ()=>{
    try{
        await connectDB(process.env.MONGO_URI)
        await Product.deleteMany();
        await Product.create(jsonProducts)
        process.exit(0)
        console.log('Success!!!!')
    }catch(error){
        console.log(error)
        process.exit(1)
    }
}
start()