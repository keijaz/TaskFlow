require('dotenv').config()
const bcrypt = require('bcrypt');
const UserList = require("../models/usermodels");
const jwt = require('jsonwebtoken')
const TaskList = require("../models/taskmodels");
// const { deleteUser } = require('./taskController');
 
// registration with mongodb
const registerUser = async (req, res) => {
    if (!req.body.UserName || !req.body.Password) {
    return res.status(400).send("UserName and password are required");
    }
    try {
        const hashedPassword = await bcrypt.hash(req.body.Password, 10) //(pass, salt)
        const user = new UserList({
            UserName: req.body.UserName,
            Password: hashedPassword
        })
        const newUser = await user.save()
        res.status(201).json(newUser)

    }
    catch (err) { 
        console.error('Registration error:', err); // ← ADD THIS
        res.status(500).send(err.message); }
}

// delete user
const deleteUser = async (req, res) => {
    try {
        const requestingUser = req.user.UserName;
        const userToDelete = req.body.UserName; 

        if (requestingUser !== userToDelete) {
            return res.status(403).send("You can only delete your own account");
        }
        console.log(userToDelete)
        await UserList.deleteOne({ UserName: userToDelete });
        await TaskList.deleteMany({ UserName: userToDelete });

        res.status(200).json({ message: "User deleted successfully" });

    } catch (err) { 
        console.error('Delete error:', err); 
        return res.status(500).send("Could not delete");
    }
} 


//makes sure username and password match with the database
const authenticateUser = async (req) => {
    const { UserName, Password } = req.body;
    
    if (!UserName || !Password) {
        throw new Error("Username and password are required");
    }

    const user = await UserList.findOne({ UserName });
    if (!user) {
        throw new Error("User not found");
    }

    const isPasswordValid = await bcrypt.compare(Password, user.Password);
    if (!isPasswordValid) {
        throw new Error("Invalid password");
    }

    // console.log(user)
    return user; // Return the user object if authentication succeeds
};

//returns jwt access token that can be used to perform tasks
const getAcessToken = (user) => {

    const payload = {
        UserName: user.UserName
    };
    
    // const accessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1h' })
    return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1h' })

    //console.log(accessToken)
    // return ({accessToken})
}

//let refTokens = []

// const getRefreshToken = (user) => {

//     const payload = {
//         UserName: user.UserName
//     };

//     const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '1d' });
//     //refTokens.push(refreshToken)
//     return ({"Refresh Token":refreshToken})
// }


// after autheticating token is passed to user
const login = async (req, res) => {

    try {
        const user = await authenticateUser(req)

        const accessToken = getAcessToken(user)

        //const refreshTokens = getRefreshToken(user)
        
        return res.json({
            Message: "Login successful",
            accessToken, 
            //refreshTokens,
            User: user.UserName
        })
    }
    catch (err) {
        console.error('Registration error:', err);
        res.status(500).send(err.message); 
    }
}

module.exports = {
    registerUser,
    login,
    deleteUser
}

