const CustomAPIError = require('./custom-error')
const{StatusCodes} = require('http-status-codes')
class BadRequest extends CustomAPIError {
 constructor (message ,statusCode){
     super(message)
     this.statusCode = StatusCodes.BAD_REQUEST
 }
}
//const  createCustomError = (msg,statusCode) =>{
  //  return new CustomAPIError(msg,statusCode)
//}
module.exports = BadRequest