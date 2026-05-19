const errorHandlerMiddleWare = (err,req,res,next) =>{
    console.log(err)
  //  return res.status(500).json({msg:`something went wrong try again later`})
  return res.status(err.status).json({msg:err.message})
}
module.exports = errorHandlerMiddleWare
{/*const {CustomAPIError} = require('../errors/custom_error')
const errorHandlerMiddleWare = (err,req,res,next) =>{
   if(CustomAPIError && err instanceof CustomAPIError){
  return res.status(err.status).json({msg:err.message})
}
  return res.status(500).json({msg:`something went wrong try again later`})
}
module.exports = errorHandlerMiddleWare*/}