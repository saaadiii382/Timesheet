import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import api from './routes/api.js';
const app=express();
app.use(helmet());app.use(cors({origin:process.env.CLIENT_URL||'http://localhost:5173'}));app.use(express.json({limit:'1mb'}));app.use(morgan('dev'));
app.use('/api/auth',rateLimit({windowMs:15*60*1000,max:30,standardHeaders:true,legacyHeaders:false}));
app.use('/api',api);
app.use((err,req,res,next)=>{console.error(err);if(err.name==='ValidationError')return res.status(400).json({message:err.message});if(err.code===11000)return res.status(409).json({message:'A record with this value already exists'});res.status(500).json({message:process.env.NODE_ENV==='production'?'Server error':err.message||'Unexpected server error'});});
const port=process.env.PORT||5000;
if(!process.env.MONGODB_URI||!process.env.JWT_SECRET){console.error('Missing MONGODB_URI or JWT_SECRET in server/.env');process.exit(1)}
try{await mongoose.connect(process.env.MONGODB_URI);console.log('MongoDB connected');app.listen(port,()=>console.log(`Precision Track API listening on http://localhost:${port}`));}catch(e){console.error('MongoDB connection failed:',e.message);process.exit(1)}
