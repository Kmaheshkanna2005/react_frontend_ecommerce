import React from 'react'
import './Header.css'
const Header = () => {
  return (
    <div className='header'> 
    <div className='header-contents'>
        <h2 className='slogan'>Order your Favourite Food Here</h2>
        <p className='para'>The Food Web App is a simple and user-friendly online food ordering platform where customers can browse a wide range of dishes, add items to their cart, and place orders seamlessly. The app features a clean interface with categories like Pizza, Burgers, Pasta, and more, making it easy to explore menus and discover new tastes.</p>
        <button>View Menu</button>
    </div>
    </div>
  )
}

export default Header