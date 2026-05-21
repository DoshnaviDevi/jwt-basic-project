const CustomAPIError = require('./custom-error')
const{StatusCodes} = require('http-status-codes')
class UnauthenticatedError extends CustomAPIError {
 constructor (message ,statusCode){
     super(message)
     this.statusCode = StatusCodes.UNAUTHORIZED
 //    this.statusCode = 401
 }
}
//const  createCustomError = (msg,statusCode) =>{
  //  return new CustomAPIError(msg,statusCode)
//}
module.exports = UnauthenticatedError 