import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import { Products } from './Products'
export const Mains = () => {
  return (
    <div>
      
      <Link to ="/"className='navbar'>Mains</Link>
      <Link to="/Home" className='navbar'>Home</Link>
      <Link to="/About" className='navbar'>about</Link>
      <Link to="/Products" className='navbar'>Products</Link>
      <Link to="/AllProducts" className='navbar'>Allproduct</Link>
      <Link to="/cart" className='navbar'>Cart</Link>

      <Outlet></Outlet>
    </div>
  )
}

export default Mains
