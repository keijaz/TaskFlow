const TaskList = require("../models/taskmodels")
const UserList = require("../models/usermodels");

// '/'
const getTasks = async (req, res) => { 

    const UserName = req.user.UserName
    let {key, value} = req.query
    let tasks = await TaskList.find({UserName})

    try {
        if (key && value) {
            tasks = await TaskList.find({$and: [ {UserName}, {[key]: {$regex: new RegExp(`^${value}`, "i")}} ] })
        }}

    catch (err) {
        res.status(500).json({ message: err.message })
    }
    if (tasks.length === 0) {return res.send("No Task found")}
    return res.json(tasks)
}

// const deleteUser = async (req, res) => {
//     try {
//         const requestingUser = req.user.UserName;
//         const userToDelete = req.body.UserName; 

//         if (requestingUser !== userToDelete) {
//             return res.status(403).send("You can only delete your own account");
//         }

//         await UserList.deleteOne({ UserName: userToDelete });
//         await TaskList.deleteMany({ UserName: userToDelete });

//         res.status(200).json({ message: "User deleted successfully" });

//     } catch (err) { 
//         console.error('Delete error:', err); 
//         return res.status(500).send("Could not delete");
//     }
// } 

// getTasks without query
// const getTasks = async (req, res) => {
//     const UserName = req.user.UserName

//     try {
//         const tasks = await TaskList.find({UserName});
//         if (tasks.length === 0) {
//             return res.status(200).json({ message: "No tasks found", tasks: [] });
//         }
//         return res.status(200).json(tasks);
//     } 
//     catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// }


// '/:id'
// const getTasksById = (req, res) => {
//     if (req.user.UserName === res.task.UserName) {return res.json(res.task)}
//     else {res.send('Could not find any task in your directory with that ID')}
// }


const getTasksById = (req, res) => {
    req.user.UserName === res.task.UserName 
        ? res.json(res.task) 
        : res.status(403).send('Not authorized to access this task');
};

// '/'
const addTask = async (req, res) => { 
    const task = new TaskList({
        Desc: req.body.Desc,
        Status: req.body.Status,
        UserName: req.user.UserName
    })
    try {
        const newTask = await task.save()
        res.status(201).json(newTask)
    }
    catch (err) {
        res.status(400).json({message: err.message})
    }
} 

// // '/:id'
// const updateTask = async (req, res) => { 
//     // if (req.user.UserName !== res.task.UserName) {return res.send("Access Denied")}
//     // if (req.body.Desc) {res.task.Desc = req.body.Desc}
//     // if (req.body.Status) {res.task.Status = req.body.Status}

//     (req.user.UserName !== res.task.UserName) ? res.send("Access Denied") : null;
//     (req.body.Desc) ? res.task.Desc = req.body.Desc : null;
//     (req.body.Status)? res.task.Status = req.body.Status : null;

//     try {
//         const updatedtask = await res.task.save()
//         res.json(updatedtask)
//     }
//     catch (err) {
//         res.status(400).send("Could not Update")
//     }
// }

const updateTask = async (req, res) => { 
    // Check access first and return if denied
    if (req.user.UserName !== res.task.UserName) {
        return res.status(403).send("Access Denied");
    }
    
    // Update fields if they exist in request body
    if (req.body.Desc !== undefined) {
        res.task.Desc = req.body.Desc;
    }
    if (req.body.Status !== undefined) {
        res.task.Status = req.body.Status;
    }

    try {
        const updatedtask = await res.task.save();
        res.json(updatedtask);
    }
    catch (err) {
        res.status(400).send("Could not Update");
    }
}

// '/:id'
const deleteTask = async (req, res) => { 
    const UserName = req.user.UserName;
    
    if (UserName !== res.task.UserName) {
        return res.status(403).send("Access Denied");
    }

    try {
        if (!res.task) { 
            return res.status(404).send("Task not found");
        }
        
        await TaskList.deleteOne({ _id: res.task._id });

        const updatedTasks = await TaskList.find({UserName});
        
        res.status(200).json({
            message: "Task deleted successfully",
            tasks: updatedTasks
        });

    } 
    catch (err) {
        console.error('Delete error:', err); 
        return res.status(500).send("Could not delete");
    }
}


// middleware ================
const findTasksById = async (req, res, next) => { 
    let task;
    try {
        task = await TaskList.findById(req.params.id)
        if (!task) {return res.status(404).send("Task does not exist")}
    }
    catch (err) {
        // return res.status(404).json({message: err.message})
        return res.status(404).send("Could not find task")
    }

    res.task = task
    next()
}

module.exports = {
    findTasksById,
    getTasks,
    getTasksById,
    addTask,
    updateTask,
    deleteTask
}