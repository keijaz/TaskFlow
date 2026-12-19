import React, { useState } from 'react'
import add_icon from '../../assets/add_icon.png'

export default function AddTask({addTask, sound}) {
    const [taskText, setTaskText] = useState("")
    

    return (
        <form className='add-form'>
            <input 
            className='add-input' 
            value={taskText} 
            onChange={e => setTaskText(e.target.value)} 
            type='text' 
            id='item'
            placeholder='Add Task'
            onKeyDown={(e) => {  if (e.key === "Enter" ) { addTask(taskText); setTaskText(''); } }}
            />
            <img 
            className='btn-add' 
            src={add_icon} 
            onClick={() => {addTask(taskText); sound(); setTaskText('')}}/>
        </form>
    )
}


