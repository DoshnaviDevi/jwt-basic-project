{/*const mongoose = require('mongoose')
const connectionString = 
'mongodb+srv://Doshna:1234@nodeexpressprojects.folvaj7.mongodb.net/)5-TASK-MANAGER?retryWrites=true&w=NodeExpressProjects'

mongoose.connect(connectionString)
.then(()=>console.log('CONNECTED TO THE DB'))
.catch((err)=>console.log(err))
*/}
const mongoose = require('mongoose')
//const connectionString = 'mongodb+srv://Doshna:1234@nodeexpressprojects.folvaj7.mongodb.net/05-TASK-MANAGER?retryWrites=true&w=NodeExpressProjects'

const connectDB = (url)=>{
    //return mongoose.connect(connectionString)
    return mongoose.connect(url)
}

module.exports = connectDB
//mongoose.connect(connectionString)
//.then(()=>console.log('CONNECTED TO THE DB'))
//.catch((err)=>console.log(err))