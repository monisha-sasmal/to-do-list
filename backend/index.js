const express = require ('express');
const mongoose =  require ('mongoose');
const routes = require('./routes/ToDoRoute')
const cors = require("cors")
require('dotenv').config()
const app = express()
const PORT = process.env.port || 5000
app.use(express.json())
app.use (cors())
// app.get("/",async (req,resp)=>{
//     resp.send("hello from the monisha");
//  })
const MONGO_URI = process.env.MONGODB_URL;

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));
  app.use(routes)


app.listen(PORT,()=>{
    console.log(`listening on :${PORT}`)
})