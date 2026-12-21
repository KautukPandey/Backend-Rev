const express = require('express')
const app = express()
const PORT = 8383

let data = ['james']


app.use(express.json())

app.get('/', (req,res) => {
    res.send(`
            <body
            style="background:pink;
            color:blue;">
                <h1>Data</h1> 
                <p>${JSON.stringify(data)}</p>
                <a href="/dashboard">Dashboard</a>
            </body>
            <script>console.log('This is my script')</script>
        `)
    
})

app.get('/dashboard',(req,res)=>{
    res.send(`
        <body>

        <h1>dashboard</h1>
        <a href="/">Home</a>
        </body>
        `)
})



app.get('/api/data',(req,res)=>{
    console.log("This one is for data");
    res.status(599).send(data)
})


app.post('/api/data',(req,res)=>{
    const newEntry = req.body
    console.log(newEntry);
    data.push(newEntry.name)
    res.sendStatus(201)
})


app.delete('/api/endpoint',(req,res)=>{
    data.pop()
    console.log("We deleted the last element");
    res.sendStatus(203)
})

app.listen(PORT, () => {
    console.log(`Server has started on ${PORT}`);
    
})




