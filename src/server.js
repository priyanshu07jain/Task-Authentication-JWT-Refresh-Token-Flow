import express from 'express'
import { connectDb } from './confiq/db.js';
import authRouter from './routes/authRouter.js';
const app=express();
app.use(express.json());
app.use("/",authRouter);

connectDb().then(()=>{
    console.log("db is connected...");
    app.listen(2222,()=>{
    console.log("server started at 2222...");
})
})
.catch((e)=>{
    console.error(e);
})
