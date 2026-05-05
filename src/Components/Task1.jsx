Task1.jsx 
import React, { useState } from 'react'

const Task1 = () => {
  const [name, setName] = useState("")

  const handleChange = (e) => {
    setName(e.target.value)
  }

  return (
    <>
      <div className='Input-box'>
        <input 
          type='text' 
          placeholder='Enter your Name'
          value={name}
          onChange={handleChange}
        />
      </div>

      <h2>Your Name: {name}</h2>
    </>
  )
}

export default Task1