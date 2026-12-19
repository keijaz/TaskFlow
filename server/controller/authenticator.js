require('dotenv').config()

const jwt = require('jsonwebtoken')

const authenticateToken = (req, res, next) => {

    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1] // token = A && B => returns B only is A is true
    if (token == null) {return res.status(401).send('No token')}

    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
        if (err) {return res.status(403).send('Error in authenticating token')}
        req.user = user
        next()
    })
}

module.exports = { authenticateToken };