const jwt = require('jsonwebtoken')
//const CustomAPIError = require('../errors/custom-error')
const {BadRequestError} = require('../errors/bad-request')
const login = async (req,res)=>{
    const{username,password} = req.body
    //mongoose validation
//Joi
//check in the controller
if(!username || !password){
  //  throw new CustomAPIError('please provide email and password',400)
  throw new BadRequestError('please provide email and password')
}
const id = new Date().getDate()

//try to keep payload small, better experience for user
const token = jwt.sign({id ,username},process.env.JWT_SECRET,{expiresIn:'30d'})
 //   console.log(username,password);
   // res.send('Fake Login/Register/Signup Route')
   res.status(200).json({msg:'user created',token})
}
const dashboard = async(req,res)=>{
   // console.log(req.headers);
   console.log(req.user);
   const luckyNumber = Math.floor(Math.random()*100)
    //john
    res.status(200).json({msg:`Hello ${req.user.username} ,`,secret:`Here is your authorized data,you${luckyNumber}`})
}
  {/* const authHeader  = req.headers.authorization;
   if(!authHeader || !authHeader.startsWith('Bearer')){
    throw new CustomAPIError('No token provided ',401)
   }
   const token = authHeader.split(' ')[1]
   //console.log(token);*/}
   {/*try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET)
    const{id,username} = decoded
    const luckyNumber = Math.floor(Math.random()*100)
    //john
    res.status(200).json({msg:`Hello ${decoded.username} ,`,secret:`Here is your authorized data,you${luckyNumber}`})

   // console.log(decoded)
   }catch(error){
    throw new CustomAPIError('Not authorized to accesss this route',401)
   }
    //const luckyNumber = Math.floor(Math.random()*100)
   // res.status(200).json({msg:`Hello ,john Doe`,secret:`Here is your authorized data,you${luckyNumber}`})
}*/}
module.exports = {
    login,dashboard
}