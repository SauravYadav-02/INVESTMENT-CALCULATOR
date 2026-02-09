import logo from '../assets/logo.png'
import React from 'react'

const Header = () => {
  return (
    <header id='header'>
        <img src={logo} alt='Logo Showing a money' />
        <h1>Investment Calculator</h1>
    </header>
  )
}

export default Header