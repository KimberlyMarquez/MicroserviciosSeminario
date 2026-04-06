const express = require('express');
const app = express()

app.get('/users', (req, res) => {
    res.json([
        { id: 1, name: "Kim" },
        { id: 2, name: "Libia" },
        { id: 3, name: "Diana" },
        { id: 4, name: "Carlos" }
    ]);
});

app.listen(3001,  () => {
    console.log("Users service running on port 3001");
});