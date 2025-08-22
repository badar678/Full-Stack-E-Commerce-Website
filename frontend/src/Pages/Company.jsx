import React from 'react';
import '../Pages/CSS/Company.css';

const Company = () => {
  return (
    <div className="company">
      <div className="company-container">
        <h1>About Our Company</h1>

        <p>
          <strong>SHOPPER</strong> is more than just an e-commerce platform — we are a team dedicated to delivering fashion to your doorstep. With a wide range of clothing for men, women, and kids, we aim to be the go-to choice for every wardrobe refresh.
        </p>

        <h2>Our Mission</h2>
        <p>
          To provide high-quality, trendy, and affordable fashion to every home in Pakistan and beyond. We are committed to making online shopping fast, secure, and enjoyable.
        </p>

        <h2>Our Vision</h2>
        <p>
          To become one of the leading online fashion retailers in South Asia, known for customer satisfaction, reliability, and trendsetting styles.
        </p>

        <h2>Our Values</h2>
        <ul>
          <li><strong>Customer First:</strong> Everything we do starts with our customers' needs.</li>
          <li><strong>Integrity:</strong> We believe in being honest and transparent in our work.</li>
          <li><strong>Innovation:</strong> We embrace new ideas and technologies to stay ahead.</li>
          <li><strong>Teamwork:</strong> We grow together and support one another.</li>
        </ul>

        <h2>Our Team Culture</h2>
        <p>
          At SHOPPER, we work as a family. Our team is passionate, creative, and driven by the goal to build the best shopping experience for our users.
        </p>

        <h2>Looking Ahead</h2>
        <p>
          We’re expanding our product lines, improving our delivery systems, and investing in customer service to ensure you always get the best from SHOPPER.
        </p>

        <p className="thanks">Thank you for being a part of our journey!</p>
      </div>
    </div>
  );
};

export default Company;
