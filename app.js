require('dotenv').config();
const express = require('express');
const app = express();
const ejs = require('ejs');
const port = process.env.PORT || 3000;

const mongoose = require('mongoose');

mongoose.connect(process.env.DBURI).then(()=>{
    console.log("Connected to MongoDB");
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}).catch(err=>console.log(err.message));

app.use(express.static(require('path').join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// set a view engine
app.set("view engine", "ejs");
app.set("views", require('path').join(__dirname, "views"));

// routes
app.use("/products", require('./routes/router'));