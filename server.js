const express=require('express');
const path=require('path');
const app=express();
const PORT=3000;

const items=[
    {id:1,title:'Learn Express',type:'note',content:'Routes,req,res,JSON responses.'},
    {id:2,title:'Express Docs',type:'link',content:'https://expressjs.com'},
    {id:3,title:'REST api ideas',type:'note',content:'plan CRUD routes for vault.'},
    {id:4,title:'Node.js DOCS',type:'link',content:'https://nodejs.org/docs'},
    {id:5,title:'Thunder Clinet Clips',type:'note',content:'use it to test GET/POST quickly.'},
];
app.use(express.static(path.join(__dirname,'public')));

app.get('/items',(req,res)=>{
    res.sendFile(path.join(__dirname,'public','index.html'));
});
app.get('/items/:id',(req,res)=>{
    res.sendFile(path.join(__dirname,'public','item.html'));
});

app.get('/api/items',(req,res)=>{
    const {type}=req.query;
    if(type)return res.json(items.filter((i)=> i.type===type));
    res.json(items);
});
app.get('/api/items/:id', (req, res) => {
    const item = items.find((i) => i.id === Number(req.params.id));
    if (!item) return res.status(404).json({ error: 'Item not found' });
    res.json(item);
});
app.get('/api/stats',(req,res)=>{
    res.json({
        notes:items.filter((i)=>i.type==='note').length,
        links:items.filter((i)=>i.type==='link').length,
    });
});
app.listen(PORT,()=>console.log(`Server running on port ${PORT}`));