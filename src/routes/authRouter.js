import express from 'express'
import { User } from '../models/user.js';
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
const authRouter=express.Router();

authRouter.post("/register",async(req,res)=>{
    try{
        const {firstName,lastName,email,password}=req.body;
       const hashedPassword=await bcrypt.hash(password,9);
       const user= new User({
        firstName,
        lastName,
        email,
        password:hashedPassword
    })
    await user.save();
    res.status(200).json({message:"user registered succesfully",user:user});
    }
    catch(err){
        res.status(400).send("error happens in register",err);
    }
})
authRouter.post("/login",async(req,res)=>{
   try{
const {email,password}=req.body;
    const user=await User.findOne({email:email});
    if(!user){
        throw new Error("user does not exists")
    }

    const isvalid=await bcrypt.compare(password,user.password);
    if(!isvalid){
        throw new Error("password is invalid")
    }

    
    const accessToken= jwt.sign({user},"node123",{expiresIn:"1m"});
    const refreshToken= jwt.sign({user},"node123",{expiresIn:"7D"});
    console.log(accessToken);
    console.log(refreshToken);
    res.cookie("refreshToken",refreshToken)
    .header("Authorization",accessToken);
    res.status(200).send(user);
   }
   catch(err){
    res.status(400).json({message:"error in login",err:err});
   }
})

authRouter.post("/refresh-token",async(req,res)=>{
const refreshToken=req.cookies['refreshToken'];
if(!refreshToken){
    res.status(400).send("no refresh token provided")
}

  try {
    const decoded = jwt.verify(refreshToken, node123);
    const accessToken = jwt.sign({ user: decoded.user }, node123, { expiresIn: '1h' });

    res
      .header('Authorization', accessToken)
      .send(decoded.user);
  } catch (error) {
    return res.status(400).send('Invalid refresh token.');
  }
})
export default authRouter;