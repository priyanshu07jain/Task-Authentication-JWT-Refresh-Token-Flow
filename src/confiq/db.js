import mongoose from 'mongoose'
export const connectDb=async()=>{
    await mongoose.connect("mongodb+srv://pj:12345@cluster0.bpsahqe.mongodb.net/?appName=Cluster0");
}