import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import Route from './routes/Routing.js';
dotenv.config();
const app=express();
app.use(cors());
app.use(express.json());
app.listen(process.env.PORT,()=>
{
    console.log(`server connected sucessfully on port ${process.env.PORT}`);
});
mongoose.connect(process.env.MONGO_URL).then(()=>
{
    console.log("mongoose connected sucessfully ");
}).catch(err=>
{
    console.log(err);
}
)
app.use("/",Route);