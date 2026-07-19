import express from 'express';
import morgan from 'morgan';
import cors from 'cors';

const app=express();
app.use(cors());
app.use(morgan('dev'));

const started=Date.now();

app.get('/health',(req,res)=>res.json({status:'healthy'}));

app.get('/status',(req,res)=>{
  res.json({
    status:'OK',
    server:'Node API',
    version:'1.0.0',
    uptimeSeconds:Math.floor((Date.now()-started)/1000),
    time:new Date().toISOString()
  });
});

app.listen(3000,()=>console.log('API listening on http://localhost:3000'));
