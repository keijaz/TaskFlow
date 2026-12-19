const express = require('express')
const router = express()
const taskController = require('../controller/taskController')
const authenticator = require('../controller/authenticator')

router.use(express.json());

router.param('id', taskController.findTasksById)

router.get('/', authenticator.authenticateToken, taskController.getTasks)

router.get('/:id', authenticator.authenticateToken, taskController.getTasksById)

router.post('/',authenticator.authenticateToken, taskController.addTask)

router.patch('/:id', authenticator.authenticateToken, taskController.updateTask)

router.delete('/:id', authenticator.authenticateToken, taskController.deleteTask)

// router.delete('/delete', authenticator.authenticateToken, taskController.deleteUser)

module.exports = router 