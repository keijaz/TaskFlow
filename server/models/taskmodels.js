const mongoose = require('mongoose')

const taskListSchema = new mongoose.Schema({
    UserName: {
        type: String, 
        required: true,
    }, 
    Desc: {
        type: String,
        required: true
    },
    Status: {
        type: Boolean,
        required: true,
        default: false
    }
}) 

module.exports = mongoose.model('tasklist', taskListSchema) 
