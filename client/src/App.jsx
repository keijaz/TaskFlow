import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import Register from './components/pages/register';
import Login from './components/pages/login';
import Homepage from './components/pages/Homepage';
import ToDoHomepage from './components/pages/ToDoHomepage';
import DeleteAccount from './components/pages/DeleteAccount';

function App() {
 
  return (
  <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/todos" element={<ToDoHomepage />} />
      <Route path="/delete" element={<DeleteAccount />} />
    </Routes>
  )
}

export default App