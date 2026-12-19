import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Form from '../UI/Form';

export default function DeleteAccount() {
  const [loginName, setLoginName] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const deleteUser = async (e) => {
    e.preventDefault();
    try {
      setError(''); 
      
      const token = localStorage.getItem('accessToken');
      
      const response = await axios.delete('http://localhost:3000/users/delete', {
        data: { 
          UserName: loginName, 
          Password: loginPassword
        },
        headers: {
          Authorization: `Bearer ${token}` 
        }
      });

      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      
      // navigate('/');
      navigate('/', { state: { fromDeleteAccount: true, message: 'Account deleted successfully!' } })
      
    } catch (err) {
      console.log('Delete error:', err);
      if (err.response?.status === 401 || err.response?.status === 403) {
        setError('⚠︎ Invalid Credentials');
      } else if (err.response?.status === 500) {
        setError('⚠︎ Server error. Please try again.');
      } else {
        setError('⚠︎ Deletion Failed. Please try again.');
      }
    }
  }

  return (
    <Form
      formLabel={'Delete Account'}
      funcOnSubmit={deleteUser}
      buttonName={'Delete'}
      setName={setLoginName}
      setPassword={setLoginPassword}
      error={error}
      btnClassname = {'del-button'}
    />
  );
}