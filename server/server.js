const express = require("express")
const cors = require("cors")
const connectDB = require("./configs/db")
require("dotenv").config()

const { clerkMiddleware } = require("@clerk/express");
const clerkWebhooks = require("./controllers/clerkWebhooks");

connectDB()
const app = express()
const PORT = process.env.PORT || 3000

app.use(cors()) // enable cross-origin resource sharing

//Middlewares
app.use(express.json())
app.use(clerkMiddleware())
app.use(express.urlencoded({extended:true}))

//api to listen clerk webhooks
app.use("/api/clerk" , clerkWebhooks)

app.get("/" , (_ , res) => {
    res.send("API is working")
})

app.listen(PORT , () => console.log(`server are running on port ${PORT}`))