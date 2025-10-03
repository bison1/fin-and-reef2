import React from 'react';
import { Link } from 'react-router-dom';
export default function Navbar(){
  return (
    <header className="header">
      <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div style={{fontSize:20,fontWeight:700}}>Fin & Reef</div>
        <nav className="nav">
          <Link to="/" style={{textDecoration:'none'}}>Home</Link>
          <Link to="/forecast" style={{textDecoration:'none',marginLeft:12}}>Forecast</Link>
          <Link to="/shop" style={{textDecoration:'none',marginLeft:12}}>Shop</Link>
          <Link to="/about" style={{textDecoration:'none',marginLeft:12}}>About</Link>
          <Link to="/contact" style={{textDecoration:'none',marginLeft:12}}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}
