require("dotenv").config({ override: true });



const express = require("express");

const mongoose = require("mongoose");
const cors = require("cors");

const postRoutes = require("./routes/posts");

const app = express();


const port = process.env.PORT || 7000;


app.use(express.json());

app.use(cors());

mongoose.connect(process.env.MONGO_URI)
    .then(() =>
        console.log("mongodb is connected"))
    .catch((error) => {
        console.log("error in connecting to mongo db", error)
    })







app.use("/posts", postRoutes)





app.get('/', (req, res) => {
    try {
        res.status(200).send({
            message: "hey sever is running"
        })
    } catch (error) {
        console.log(error)
    }
})


app.listen(port, () => {
    console.log(`server listening on port ${port}`)
})