
import React from 'react'

const Display = ({value}) => {
  return (
   <>
   <input
    type="text"  
    className='form-control mb-3 text-end fs-4'
    value={value}
    readOnly
    />
   
   
   </>
  )
}

export default Display