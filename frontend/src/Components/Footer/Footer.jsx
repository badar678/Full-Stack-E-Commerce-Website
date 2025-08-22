import React from 'react'
import './Footer.css'
import footer_logo from '../Assets/logo_big.png'
import instagram_icon from '../Assets/instagram_icon.png'
import pintester_icon from '../Assets/pintester_icon.png'
import whatsapp_icon from '../Assets/whatsapp_icon.png'

export const Footer = () => {
  return (
    <div className="footer">
    <div className="footer-logo">
        <img src={footer_logo} alt="" />
        <p>SHOPPER</p>
    </div>
    <ul className="footer-links">
        <a href="/company"><li>Company</li></a>
        <a href="/mens"><li>Products</li></a> 
        <a href="/offices"><li>Offices</li></a>
        <a href="/about"><li>About</li></a>
        <a href="/contact"><li>Contact</li></a>
    </ul>
    <div className="footer-social-icon">
        <div className="footer-icons-container">
            <a href="https://www.instagram.com/badar_619_" target="_blank" rel="noopener noreferrer">
            <img src={instagram_icon} alt="Instagram" />
            </a>
        </div>
        <div className="footer-icons-container">
            <a href="https://www.instagram.com/badar_619_" target="_blank" rel="noopener noreferrer">
            <img src={pintester_icon} alt="Instagram" />
            </a>
        </div>
        <div className="footer-icons-container">
            <a href="https://www.instagram.com/badar_619_" target="_blank" rel="noopener noreferrer">
            <img src={whatsapp_icon} alt="Instagram" />
            </a>
        </div>
    </div>
    <div className="footer-copyright">
        <hr />
    <p>Copyright @ 2025 - All Right Reserved.</p>
    </div>
    </div>
  )
}
export default Footer
