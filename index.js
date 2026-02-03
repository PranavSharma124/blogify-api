const express = require('express');
const app = express();

app.get('/home', (req, res) => {
    res.send("Hello, this is our first backend server!");
});

app.listen(3000,()=>{
    console.log(`Server is running on PORT= ${3000}`);
})

