import React, { useState, useEffect } from 'react';
// import Button from '../UI/Button';
import Form from '../UI/Form';
import axios from 'axios';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';

export default function Login() {

  const [loginName, setLoginName] = useState()
  const [loginPassword, setLoginPassword] = useState()
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const location = useLocation();
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (location.state?.fromRegister) {
      setShowSuccess(true);
    
      window.history.replaceState({}, document.title)
      
      const timer = setTimeout(() => setShowSuccess(false), 5000)
      return () => clearTimeout(timer)
    }
  }, [location.state])

  const loginUser = async (e) => {
    e.preventDefault();
    try {
      setError(''); 
      
      const response = await axios.post('http://localhost:3000/users/login', {
        UserName: loginName, 
        Password: loginPassword
      });

      localStorage.setItem('accessToken', response.data.accessToken);
      localStorage.setItem('user', response.data.User);
      
      console.log(localStorage.getItem('user'));
      navigate('/todos');
      
    } catch (err) {
      console.log('Login error:', err);
      if (err.response?.status === 500) {
        setError('⚠︎ Invalid Login Credentials')
      } else {
        setError('⚠︎ Login Failed. Please try again.')
      }
    }
  }

  return (
    <>

    {showSuccess && ( <div className="success-text"> {location.state?.message || 'Account created successfully!'}  </div>  )}

    <Form
    formLabel= {'Login'}
    funcOnSubmit={loginUser}
    buttonName = {'Login'}
    setName = {setLoginName}
    setPassword = {setLoginPassword}
    error = {error}
    />

    </>

  )
}