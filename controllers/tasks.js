{/*const getAllTasks = (req,res)=>{
    res.send('all items from the file')
}
const createTask = (req,res)=>{
   // res.send('create task')
   res.json(req.body)
}
const getTask = (req,res)=>{
 //   res.send('get task')
 res.json({id:req.params.id})
}
const updateTask = (req,res)=>{
    res.send('update task')
}
const deleteTask = (req,res)=>{
    res.send('delete task')
}
module.exports = {
    getAllTasks,
    createTask,
    updateTask,
    getTask,
    deleteTask
}*/}
const Task =  require('../models/Task')
const asyncWrapper = require('../middleware/async')
const {createCustomError} = require('../errors/custom_error')
const getAllTasks = asyncWrapper(async (req,res)=>{
        const tasks = await Task.find({})
        res.status(200).json({tasks})
        res.status(500).json({msg:error})

})
{/*const getAllTasks = async (req,res)=>{
    try{
        const tasks = await Task.find({})
        res.status(200).json({tasks})
    //   res.status(200).json({tasks,amount:tasks.length})
   // res.status(200).json({status:"success",data:{tasks,/////nbHits:tasks.length}})
    }
    catch(error){
        res.status(500).json({msg:error})
    }
   // res.send('get all the items')
}*/}
const createTask =asyncWrapper(async (req,res)=>{
   
   const task = await Task.create(req.body)
  res.status(201).json({task})
     //   res.status(500).json({msg:error})
})
const getTask = asyncWrapper(async (req,res,next)=>{
        const{id:taskID} = req.params
        const task = await Task.findOne({_id:taskID})
        if(!task){
          //  const error = new Error('Not found');
            //error.status = 404;
            //return next(error)
            return next(createCustomerError(`No task with id :${taskID}`,404))
       //return res.status(404).json({msg:`no task with id:${taskID}`})
        }
        res.status(200).json({task})
        res.status(500).json({msg:error})
    //res.json({id:req.params.id})
})
const updateTask = asyncWrapper( async (req,res)=>{

    const {id:taskID} = req.params;
    const task = await Task.findOneAndUpdate({_id:taskID},
        req.body
        ,{
        new:true,
        runValidators:true
    })
   if(!task){
     return next(createCustomerError(`No task with id :${taskID}`,404))
   // return res.status(404).json({msg:`No task with id ${taskID}`})
   }
  //  res.status(200).json({id:taskID,data:req.body})
  res.status(200).json({task})
   
})
 {/*const editTask = async (req,res)=>{
   // res.send('update Task')
   try{
    const {id:taskID} = req.params;
    const task = await Task.findOneAndUpdate({_id:taskID},
        req.body
        ,{
       // new:true,
        //runValidators:true,
        //overwrite:true
        returnDocument: 'after',
        runValidators: true,
        overwrite: true,
         })
   if(!task){
    return res.status(404).json({msg:`No task with id ${taskID}`})
   }
    res.status(200).json({id:taskID,data:req.body})
   }catch(error){
      res.status(500).json({msg:error})
   }
 }
*/}
const deleteTask = asyncWrapper( async (req,res)=>{
    const {id:taskID} = req.params
    const task = await Task.findOneAndDelete({_id:taskID})
    if(!task){
         return next(createCustomerError(`No task with id :${taskID}`,404))
      //  return res.status(404).json({msg:`No task with id :${taskID}`})
    }
    res.status(200).json({task})
})
module.exports = {
    getAllTasks,
    createTask,
    getTask,
    updateTask,
    deleteTask,
 //   editTask

}
//const createTask =async (req,res)=>{
  // try{
  // const task = await Task.create(req.body)
  //res.status(201).json({task})
   // } catch(error){
     //   res.status(500).json({msg:error})
   // }
   // res.json(req.body)
//}
//const getTask = async (req,res)=>{
  //  try{
    //    const{id:taskID} = req.params
      //  const task = await Task.findOne({_id:taskID})
       // if(!task){
       //return res.status(404).json({msg:`no task with id:${taskID}`})
       // }
       // res.status(200).json({task})
    //}catch(error){
      //  res.status(500).json({msg:error})
    //}
    //const deleteTask = async (req,res)=>{
    //try{
    //const {id:taskID} = req.params
    //const task = await Task.findOneAndDelete({_id:taskID})
    //if(!task){
      //  return res.status(404).json({msg:`No task with id :${taskID}`})
      // res.status(200).json({task:null,status:'success'})
    //}
   // res.status(200).json({task})
   // }
    //catch(error){
      //  res.status(500).json({msg:error})
   // }
  //  res.send('deleteTask')
//}
{/*const updateTask =  async (req,res)=>{
   // res.send('update Task')
   try{
    const {id:taskID} = req.params;
    const task = await Task.findOneAndUpdate({_id:taskID},
        req.body
        ,{
        new:true,
        runValidators:true
    })
   if(!task){
    return res.status(404).json({msg:`No task with id ${taskID}`})
   }
    res.status(200).json({id:taskID,data:req.body})
   }catch(error){
      res.status(500).json({msg:error})
   }
}*/}
 {/*const editTask = async (req,res)=>{
   // res.send('update Task')
   try{
    const {id:taskID} = req.params;
    const task = await Task.findOneAndUpdate({_id:taskID},*/}