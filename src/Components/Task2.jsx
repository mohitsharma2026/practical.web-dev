import React from 'react'
import {Link} from 'react-router-dom'
import './Task2.css'


const Task2 = () => {
  return (
    <>
    <nav className='navbar'>
        <ul className='navlinks'>
            <li>
                <Link to='/'>Home</Link>
            </li>
            <li>
                <Link to='/About'>About</Link>
            </li>
            <li>
                <Link to='/Contact'>Contact</Link>
            </li>
            <li>
                <Link to='/Task1'>Task1</Link>
            </li>
        </ul>
    </nav>
    </>
  )
}

export default Task2