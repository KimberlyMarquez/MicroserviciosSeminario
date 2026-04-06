const express = require('express');
const app = express();

app.get('/products', (req, res) => {
    res.json([
        { id: 1, name: "Galaxy buds 3 Pro"},
        { id: 2, name: "Macbook Air"},
        { id: 3, name: "Kirby Plush Toy"},
        { id: 4, name: "Xbox Gamepass"}
    ]);
});

app.listen(3002,  () => {
    console.log("Product service running on port 3002");
});


// const axios = require('axios');

// app.get('/users-from-products', async (req, res) => {
//     const response = await axios.get('http://localhost:3001/users');
//     res.json(response.data);
// });