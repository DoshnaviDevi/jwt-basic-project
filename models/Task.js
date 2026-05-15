const mongoose = require('mongoose')
const TaskSchema = new mongoose.Schema({
  //  name:String,
   // completed:Boolean,
   name:{
    type:String,
    required:[true,'must provide name'],
    trim:true,
    maxlength:[20,'name cannot be more than 20 characters']
   },
   completed:{
     type:Boolean,
     default:false
   },})
   {/*name:{
    type:String,
    required:[true,'must provide name'],
    trim:true,
    maxlength:[20,'name cannnot be more than 20 characters']
   },
   completed:{
    type:Boolean,
    default:false,
   },*/}
module.exports = mongoose.model('Task',TaskSchema)