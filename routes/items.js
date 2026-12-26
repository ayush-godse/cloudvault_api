const express=require('express');
const items=require('../data/item');
const router=express.Router();

let nextId=items.reduce((max,i)=>Math.max(max,i.id),0)+1;
function validateItems(body){
    if(!body || typeof body!=='object')return 'Request body must be in json';
    const{title,type,content,tags}=body;
    if(typeof title!=='string' || title.trim()==='')return 'title is required';
    if(title.trim().length>=100)return 'title must be under 100 characters';
    if(type!=='note'&& type!=='link')return "type must be note or string ";
    if(type==='link'){
        if(typeof content!=='string' || !content.startsWith('http')){
            return 'content for link must start from http';
        }
    }
    if(tags!==undefined && (!Array.isArray(tags)||!tags.every((t)=>typeof t==='string'))){
        return 'tags must be array of an string';
    }
    return null;

}
router.get('/',(req,res)=>{
    const {type,tag}=req.query;
    let result=items;
    if(type)result=result.filter((i)=>i.type===type);
    if(tag)result=result.filter((i)=>i.tags && i.tags.includes(tag.toLowerCase()));
    res.json(result);
})
router.get('/:id',(req,res)=>{
    const item=items.find((i)=>i.id===Number(req.params.id));
    if(!item)return res.status(404).json({error:'item not found'});
    res.json(item);
})
//router created
router.post('/',(req,res)=>{
    const error=validateItems(req.body);
    if(error)return res.status(400).json({error});
    const{title,type,content='',tags=[]}=req.body;
    const newItem={
        id:nextId++,
        title:title.trim(),
        type,
        content,
        tags:tags.map((t)=>t.toLowerCase()),
    };
    items.push(newItem);
    res.status(201).json(newItem);

});
//router update ;
router.put('/:id',(req,res)=>{
    const item=items.find((i)=>i.id===Number(req.params.id));
    if(!item)return res.status(404).json({error:"items not foundd"});
    const error=validateItems(req.body);
    if(error)return res.status(400).json({error});
    const {title,type,content="",tags=[]}=req.body;
    item.title=title.trim();
    item.type=type;
    item.content=content;
    item.tags=tags.map((t)=>t.toLowerCase());
    res.json(item);
})
//delete
router.delete('/:id',(req,res)=>{
    const index=items.findIndex((i)=>i.id===Number(req.params.id));
    if(index===-1)return res.status(404).json({error:"item not found"});
    const [removed]=items.splice(index,1);
    res.json({message:"item deleted",item:removed});
});
module.exports=router;
