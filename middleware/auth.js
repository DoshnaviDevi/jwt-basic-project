const jwt = require('jsonwebtoken')
//const CustomAPIError = require('../errors/custom-error')
const {UnauthenticatedError} = require('../errors')
const authenticationMiddleware = async(req,res,next)=>{
   // console.log(req.headers.authorization)
   const authHeader  = req.headers.authorization;
   if(!authHeader || !authHeader.startsWith('Bearer ')){
  //  throw new CustomAPIError('No token provided ',401)
  throw new UnauthenticatedError('No token proviede')
   }
   const token = authHeader.split(' ')[1]
try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET)
    const{id,username} = decoded
    req.user = {id,username}
     next()
   {/* const luckyNumber = Math.floor(Math.random()*100)
    //john
    res.status(200).json({msg:`Hello ${decoded.username} ,`,secret:`Here is your authorized data,you${luckyNumber}`})*/}

   // console.log(decoded)
   }catch(error){
   // throw new CustomAPIError('Not authorized to accesss this route',401)
   throw new UnauthenticatedError('Not authored to access this route')
   }

}
    //const luckyNumber = Math.floor(Math.random()*100)
   // res.status(200).json({msg:`Hello ,john Doe`,secret:`Here is your authorized data,you${luckyNumber}`})
module.exports = authenticationMiddleware