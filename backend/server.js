const express = require('express');
const app=express();
const cors = require('cors');
app.use(cors());
const mongoose=require('mongoose');
app.use(express.json());

const products=[
    {
        id:1,
        name:'product1',
        price:10
    },
    {
        id:2,
        name:'product2',
        price:20
    }
]
app.get('/',(req,res)=>{
    
    res.send('hello');
})
app.get('/products',(req,res)=>{
    
    res.json(products);
})
app.get('/products/:id',(req,res)=>{
    const NewData=products.filter(items =>items.id.toString() === req.params.id);
    return res.json(NewData)
})
app.post('/add',(req,res)=>{
    const {id,name,price}=req.body;
    console.log(id,name,price);
     return res.send('data stored')
})
app.listen(5000,()=>{
    console.log('server is running on port 5000');
})