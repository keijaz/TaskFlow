import React from 'react'
import Button from './Button'

export default function Form({formLabel, funcOnSubmit, buttonName, setName, setPassword, error, btnClassname}) {
  return (
    <div className="container">
          <div className="header">
            <h1 className="title">{formLabel}</h1>
          </div>
          
          <form className="form" onSubmit={funcOnSubmit}>
            <div className="form-group">
              <label htmlFor="username" className="form-label">Username</label>
              <input 
                type="text" 
                id="username" 
                className="form-input" 
                placeholder="Username" 
                required 
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <input 
                type="password" 
                id="password" 
                className="form-input" 
                placeholder="Password" 
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
            
            <Button 
            buttonName={buttonName}
            func = {funcOnSubmit} 
            type={'submit'} 
            btnClassname = {btnClassname}
            />

            {error && <div className="error-message">{error}</div>}
    
          </form>
          
        </div>
  )
}
