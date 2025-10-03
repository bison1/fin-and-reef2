import React from 'react';
import { Link } from 'react-router-dom';
export default function Footer(){
  return (
    <footer className="footer">
      <div>© 2025, Fin and Reef.</div>
      <div style={{marginTop:8}}>
        <Link to="/about" style={{color:'#9be6d9',marginRight:12}}>About Us</Link>
        <Link to="/contact" style={{color:'#9be6d9',marginRight:12}}>Contact</Link>
        <Link to="/privacy" style={{color:'#9be6d9',marginRight:12}}>Privacy Policy</Link>
        <Link to="/terms" style={{color:'#9be6d9'}}>Terms & Conditions</Link>
      </div>
    </footer>
  );
}
