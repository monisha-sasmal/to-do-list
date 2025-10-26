const ToDoModel =require('../models/ToDoModel');
module.exports.getToDo = async (req,resp)=>{
const toDo=await ToDoModel.find();
resp.send(toDo);
}
module.exports.saveToDo=async (req,resp)=>{
const {text} =req.body

 ToDoModel.create({text})
 .then((data)=>{
    console.log("added successfully...");
    console.log(data);
    resp.send(data)
 })

}
module.exports.updateToDo= async (req,resp)=>{
    const {_id, text} = req.body
    ToDoModel
    .findByIdAndUpdate(_id, {text})
    .then(()=>resp.send("Updated Successfully...."))
    .catch((err)=> console.log(err))
}
module.exports.deleteToDo= async (req,resp)=>{
    const {_id} = req.body
    ToDoModel
    .findByIdAndDelete(_id)
    .then(()=>resp.send("Deleted Successfully...."))
    .catch((err)=> console.log(err))
}