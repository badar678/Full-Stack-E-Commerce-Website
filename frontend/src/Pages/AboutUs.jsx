import React from 'react';
import '../Pages/CSS/AboutUs.css';

const About = () => {
  return (
    <div className="about">
      <div className="about-container">
        <h1>About Us</h1>
        <p>
          <strong>Welcome to SHOPPER – Your Ultimate Fashion Destination!</strong>
        </p>
        <p>
          At <strong>SHOPPER</strong>, we believe that fashion is for everyone. That’s why we bring you a wide and stylish collection of clothing for <strong>men, women, and kids</strong> – all in one place. Whether you’re looking for casual wear, formal outfits, or the latest seasonal trends, SHOPPER is here to make your shopping experience simple, fun, and affordable.
        </p>

        <h2>Who We Are</h2>
        <p>
          SHOPPER is a modern e-commerce platform built with a passion for fashion and a commitment to quality. We’re more than just an online store – we’re a fashion-forward community that helps you dress your best every day.
        </p>

        <h2>What We Offer</h2>
        <ul>
          <li><strong>Men’s Fashion:</strong> From smart casual to classic formal wear.</li>
          <li><strong>Women’s Collection:</strong> Trendy and timeless outfits for every occasion.</li>
          <li><strong>Kids' Wear:</strong> Fun, comfortable, and durable clothing.</li>
        </ul>

        <h2>Our Promise</h2>
        <ul>
          <li><strong>Quality You Can Trust</strong></li>
          <li><strong>Affordable Prices</strong></li>
          <li><strong>Customer Satisfaction</strong></li>
        </ul>

        <p>
          Because we understand your style, your needs, and your budget. We’re not just selling clothes — we’re helping you express yourself with confidence.
        </p>

        <p className="thanks">Thank you for choosing SHOPPER. Happy shopping! 👕👗🧒</p>
      </div>
    </div>
  );
};

export default About;
