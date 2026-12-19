import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import trash from '../../assets/trash.png'
import trash_icon from '../../assets/trash_icon.png'
import Button from '../UI/Button';
import AddTask from '../UI/AddTask';
import click from '../../assets/click.mp3'

const api = axios.create({ baseURL: 'http://localhost:3000/tasks' });

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken')
    if (token) { config.headers.Authorization = `Bearer ${token}` }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      // Token expired or invalid
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default function ToDoHomepage() {
  const navigate = useNavigate()
  const [tasks, setTasks] = useState([])
  const sound = () => {  new Audio(click).play() }

  const fetchTasks = async () => {
    try {
      const response = await api.get('/')
      setTasks(response.data);

    } catch (error) {
      console.error('Error fetching tasks:', error)
    } finally {
    }
  };

  console.log('Tasks state:', tasks);

  const logout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('user')
    navigate('/')
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const toggleTaskStatus = async (taskId, currentStatus) => {
    try {
      setTasks(tasks.map(task => 
        task._id === taskId ? { ...task, Status: !currentStatus } : task
      ));
      
      await api.patch(`/${taskId}`, { 
        Status: !currentStatus 
      });
      sound()
      
    } catch (error) {
      console.error('Error updating task status:', error);

      // fetchTasks(); 
    }
  }

  const addTask = async (taskDescription) => {
    try {
      const response = await api.post('/', {
        Desc: taskDescription,
        // Status: false 
      })
      
      console.log('Task added successfully:', response.data)
      // return response.data;
      fetchTasks()
      
    } catch (error) {
      console.error('Error adding task:', error)
      throw error; 
    }
  }

  const deleteTask = async (taskId) => {
    try {
      const response = await api.delete(`/${taskId}`)
      console.log('Delete successful:', response.data)
      fetchTasks()
    } catch (error) {
      console.error('Error deleting task:', error)
      if (error.response?.status === 403) {
        alert('Access denied')
      } else {
        alert('Error deleting task')
      }
    }
  }

  const del = () => {navigate('/delete')} 

  return (
    <>
    <div className='name'>{localStorage.getItem('user')}'s Tasks</div>
    <div className="container">
      
      <AddTask
      addTask = {addTask}
      sound = {sound}
      />

      <div className="tasks-list">
        {tasks === 'No Task found' ? (
          <div className='text'>No tasks yet!</div>
        ) : (
          tasks.map(task => (
            <div key={task._id} className="task-item">
              <input
                type="checkbox"
                checked={task.Status || false}
                onChange={() => toggleTaskStatus(task._id, task.Status)}
                className="task-checkbox"
              />
              <p className={`task-desc ${task.Status ? 'completed' : ''}`}>
                {task.Desc} 
                <img className='btn' src={trash_icon} alt='Delete' onClick={() => {deleteTask(task._id); sound()}} />
              </p>
            </div>
          ))
        )}
      </div>

      <Button
        buttonName= {'Logout'}
        func = {() => logout()}  
        type={'button'}
      />

        <Button
          buttonName= {'Delete'}
          func = {() => del()}  
          type={'button'}
          btnClassname = {'del-button'}
        />

    </div>
    </>
  );
}