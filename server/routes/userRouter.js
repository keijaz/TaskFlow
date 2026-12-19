const express = require('express')
const router = express()

const userController = require('../controller/userController')
const authenticator = require('../controller/authenticator')

router.post('/register', userController.registerUser)
router.post('/login', userController.login)
router.delete('/delete', authenticator.authenticateToken, userController.deleteUser)

module.exports = router 