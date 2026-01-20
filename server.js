const express = require("express");
const app=express()
app.get('/',(req,res)=>{
    res.send("hellow")
})
app.get('/about',(req,res)=>{
    res.send("aboout")
})

app.listen(3000)
