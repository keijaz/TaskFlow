// config environment variables
require('dotenv').config()

// port imported from env
const PORT = process.env.PORT

// importing express
const express = require('express')
const app = express()

// const bcrypt = require('bcrypt')

// import mongoose for mongodb 
const mongoose = require('mongoose')
mongoose.connect(process.env.DATABASE_URL)

// for connecting to react
const cors = require('cors')
app.use(cors())

// json compatibility
app.use(express.json())

// import task routes
const taskRouter = require("./routes/taskRouter")
app.use('/tasks', taskRouter)

// import user routes
const userRouter = require("./routes/userRouter")
app.use('/users', userRouter)


//homepage
app.get('/', (req, res) => {
    res.send('Welcome To The To Do List Homepage Backend')
})

// start server
app.listen(PORT)