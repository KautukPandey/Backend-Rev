const express = require('express')
const app = express()
const PORT = 8383


app.get('/', (req,res) => {
    res.send("<h1>This is The home page</h1>")
    
})

app.get('/dashboard',(req,res)=>{
    res.send("<h1>This is The home dashboard</h1>")
})

app.listen(PORT, () => {
    console.log(`Server has started on ${PORT}`);
    
})




