import React, { useEffect, useState } from 'react'
import Button from '../UI/Button'
import { useNavigate, useLocation } from 'react-router-dom';

export default function Homepage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (location.state?.fromDeleteAccount) {
      setShowSuccess(true);
      
      // Clear the state to prevent showing on refresh
      window.history.replaceState({}, document.title);
      
      const timer = setTimeout(() => setShowSuccess(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [location.state]);
  
  const goToLogin = () => {
    navigate('/login');
  }

  const goToRegistration = () => {
    navigate('/register');
  }

  return (
    <>{showSuccess && ( <div className="success-text"> {location.state?.message || 'Account deleted successfully!'}  </div>  )}
    <div className="container">

        <div className="title">Homepage</div>

        <div className="button-group">
        <Button 
          buttonName= {'Register'}
          func = {() => goToRegistration()}  
          type={'button'}
          />

        <Button
          buttonName= {'Login'}
          func = {() => goToLogin()}  
          type={'button'}
          />
        </div>

    </div>
  </>
  )
}
