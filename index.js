const express = require('express');
const app = express();
const port = 8000;

app.get('/Hello', (req, res) =>{
    res.send('<h1>Hello</h1>')
});

app.use((req, res) =>{
    res.status(404).send('Not found page')
})



app.listen(port, () => {
    console.log('Server started on port:' + `http://localhost:${port}`);
})
