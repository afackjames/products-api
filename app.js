require('dotenv').config();
const express = require('express');
const app = express();
const productRoutes = require("./routes/routes")

const port = process.env.PORT || 3000;

const mongoose = require('mongoose');

mongoose.connect(process.env.DBURI).then(()=>{
    console.log("Connected to MongoDB");
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}).catch(err=>console.log(err.message));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
app.use("/products", productRoutes);