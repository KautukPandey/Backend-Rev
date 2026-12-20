const express = require('express')
const app = express()
const PORT = 8383

let data = {
    "name" : "james"
}

app.get('/', (req,res) => {
    res.send("<h1>This is The home page</h1>")
    
})

app.get('/dashboard',(req,res)=>{
    res.send("<h1>This is The home dashboard</h1>")
})



app.get('/api/data',(req,res)=>{
    console.log("This one is for data");
    res.send(data)
})

app.listen(PORT, () => {
    console.log(`Server has started on ${PORT}`);
    
})




