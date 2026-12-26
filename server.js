const express =require('express');
const logger=require('./middileware/logger');
const itemRouter=require('./routes/items');
const items=require('./data/item');
const app=express();
const PORT=3000;
app.use(express.json());
app.use(logger);
app.get('/',(req,res)=>{
    res.json({message:'cloudvault api is running'});

});
app.use('/api/items',itemRouter);
app.get('/api/stats',(req,res)=>{
    res.json({
        notes:items.filter((i)=>i.type==='note').length,
        link:items.filter((i)=>i.type==='link').length
    });
});

app.use((err,req,res,next)=>{
    if(err.type==='entity.parse.failed'){
        return res.status(400).json({error:'invalid jason request'});
    }
    next(err);
});
app.listen(PORT,()=>console.log(`server running on ${PORT}`));