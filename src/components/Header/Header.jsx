import React from 'react';
import { Link } from 'react-router';
import './Header.css'

const Header = () => {
    return (
        <div>
            <h3> This is Header Component</h3> 
            <nav>
                
              <Link to='/'> Home </Link>
              <Link to='/laptops'> Laptops </Link>
              <Link to='/mobiles'> Mobiles </Link>
            </nav>
         
        </div>
        
    );
};

export default Header;