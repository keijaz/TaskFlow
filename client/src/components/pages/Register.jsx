import React, { useState } from 'react'
import Button from '../UI/Button';
import Form from '../UI/Form';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register() {

  const navigate = useNavigate()

  const [registerName, setRegisterName] = useState()
  const [registerPassword, setRegisterPassword] = useState()
  const [error, setError] = useState('');

  const registerUser = (e) => {
    e.preventDefault();
    setError('');
    
    axios.post('http://localhost:3000/users/register', {
      UserName: registerName, 
      Password: registerPassword
    })
    // .then(() => navigate('/login'))
    .then(() => navigate('/login', { state: { fromRegister: true, message: 'Account created successfully!' } }))
    .catch(err => {
      console.log(err);
      if (err.response?.status === 500) {
        setError('⚠︎ Username Already Exist')
      } else {
        setError('⚠︎ Registration Failed. Please try again.')
      }
    })
  }
  

  return (
    <>
    <Form
    formLabel= {'Register'}
    funcOnSubmit={registerUser}
    buttonName = {'Register'}
    setName = {setRegisterName}
    setPassword = {setRegisterPassword}
    error = {error}
    />
    </>
  );
}