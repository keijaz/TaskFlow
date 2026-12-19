const mongoose = require('mongoose')

const usersSchema = new mongoose.Schema({
    UserName: {
        type: String,
        required: true,
        unique: true 
    },
    Password: {
        type: String,
        required: true,
    }
})

module.exports = mongoose.model('usersData', usersSchema)