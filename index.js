require('dotenv').config()
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/instagram', (req, res) => {
    res.send("Do follow @mehultiverse")
})

app.get('/linkedin', (req, res) => {
    res.send('<h1>You can send job offer letters to @Mehul Pawar</h1>')
})

app.get('/youtube', (req, res) => {
    res.send("Best teachings by far @Chai Aur Code !")
})

app.get('/race', (req, res) => {
    res.send('<h3> So in the race of Oggy & Cockroaches, Dhaplu has won the race !</h3>')
})

app.listen(port, (req, res) => {
    console.log(`Example app listening on port ${port}`);
});

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})