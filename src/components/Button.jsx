
import React from 'react'

const Button = ({label, className, onClick}) => {
  return (
    <>
    <button 
    type='button'
    className={`btn ${className} w-100 `}
    onClick={onClick}>
        {label}
    </button>
    
    </>
  )
}

export default Button