const Product = require('../models/product')
const getAllProductsStatic = async(req,res)=>{
  //  throw new Error('testing async errors')
  {/*const products = await Product.find({name:'albany '})
   // name:'vase table'
  // page :'2',
  // name:'2',*/}
  //const search = 'ab'
 //const products = await Product.find({}).sort('-name price')
 const products = await Product.find({price:{$gt:30}})
 .sort('name')
 .select('name price')
 //.limit(10).skip(5)
  //$regex:search, $options:'i'},
   res.status(200).json({products ,nbHits: products.length})
  
    //featured:true})
  //  res.status(200).json({msg:'products testing route'})
//  res.status(200).json({products ,nbhits: products.length})
}
const getAllProducts = async (req,res)=>{
 // console.log(req.query)

 const{featured,company,name,sort,fields,numericFilters } = req.query
 const queryObject = {}
if(featured){
  queryObject.featured = featured === 'true'?true:false
}
if(company){
  queryObject.company = company
}
if(name){
 // queryObject.name = name
 queryObject.name = {$regex:name, $options:'i'}
  //name
  
}
if(numericFilters){
  const operatorMap = {
    '>' :'$gt',
    '>=': '$gte',
    '=':'$eq',
    '<':'$lt',
    '<=':'$lte'
  }
  const regEx =/\b(<|>|>=|<|<=)\b/g
  let filters = numericFilters.replace(regEx,(match)=>{
    `-${operatorMap[match]}-`
  })
 // console.log(numericFilters);
 //console.log(filters)
 const options = ['price','rating'];
 filters = filters.split(',').forEach((item)=>{
  const [field,operator,value] = item.split('-')
  if(options.includes(field)){
    queryObject[field] = {[operator]:Number(value)}
  }
 })
}
const page = Number(req.query.page) || 1
const limit = Number(req.query.limit) || 10
const skip = (page -1)*limit
result = result.skip(skip).limit(limit)
//23
//4 7 7 7 2



//console.log(queryObject);
 //const products = await Product.find(req.query);
 let result = await Product.find(queryObject)
if(sort){
  //products = products.sort()
 // console.log(sort)
 const sortList = sort.split(',').join('')
}
else{
  result = result.sort((a,b)=>{
  return new Date(a.createAt)-new Date(b.createAt)
 //result = result.sort('createdAt')
})
  //})
  if(fields){
    const fieldsList = fields.spilt(',').join('')
    result  = result.select(fieldsList)
  }
 // result = result.sort('createdAt');
}
const products = await result
   // res.status(200).json({msg:'products route'})
   res.status(200).json({products ,nbHits:products.length})
}

module.exports = {
    getAllProducts,
    getAllProductsStatic,
}