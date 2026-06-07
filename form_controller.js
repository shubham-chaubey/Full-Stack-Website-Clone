const User = require('../model/form_mode1');
const form = require('../model/form_model');

const Create = async(req , res )=>{
  console.log(req.data);
    try{
      
        const result = await form.create(req.body)
        res.status(201).json(result)


      }
    catch(err){

        console.log("error")
    }
    
}
const FindAll = async(req,res)=>{
  try{
    const ans = await form.findAll()
    res.status(201).json(ans)
  }
  catch(err){
   console.log("error");
  }
}
// table second

// controllers/userController.js

const signup = async (req, res) => {
  try {


     const result = await form.create(req.body)
        res.status(201).json(result)
    }
    catch(err){
      console.log("error");
    }

  
};
const Sigupall = async(req,res)=>{
  try{
    const ans = await form.signupall()
    res.status(201).json(ans)
  }
  catch(err){
   console.log("error");
  }
}
 



module.exports = {Create,FindAll,signup,Sigupall}