require('dotenv').config();

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser")

const port = 5000;
const app = express();

const mongoose = require("mongoose")
const uri = process.env.MONGO_URI;

mongoose.set("strictQuery", false);
mongoose.connect(uri).catch(error => console.log(error));

const connection = mongoose.connection;

connection.once("open", () => { 

    console.log("The Mongo database connection has been established successfully.")
    app.use(cors());
    app.use(bodyParser.json())

    app.use(express.static('public'));


    app.get("/", (req, res) => {
        return res.send("Hello World!!!");
    });

    app.get("/somethingElse", (req, res) => {
        return res.send("Hello World2!!");
    });

    const sampleRouter = require("./routes/routes.js")

    app.use("/route", sampleRouter);

    app.listen(
        port, 
        () => console.log(`Server Running On Port ${port}...`)
    );

});



// (req, res) => {
//     return res.send("Hello World2!!");
// }