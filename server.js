import express from 'express';

const app = express();

app.get('/status',async(req,res)=>{
    res.status(200).json({message:"ok"})
})

app.get('/',async(req,res)=>{
    res.json("<h1>hello world</h1>")
});

app.listen(8080,()=>{
    console.log("server is running on port 8080")
})
