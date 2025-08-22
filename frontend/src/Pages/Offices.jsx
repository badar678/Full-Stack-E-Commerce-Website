import React from 'react';
import '../Pages/CSS/Offices.css';

const Offices = () => {
  return (
    <div className="offices">
      <div className="offices-container">
        <h1>Our Office</h1>
        <p>
          At <strong>SHOPPER</strong>, we’re proud to serve our customers from our dedicated office location in the heart of Islamabad. Our team works hard every day to ensure the best online shopping experience for men, women, and kids.
        </p>

        <h2>Head Office Address</h2>
        <p>
          <strong>SHOPPER</strong><br />
          Mall, Main Defense Ave Innovista Rawal,<br />
          Defense Avenue, Islamabad, Pakistan
        </p>

        <h2>Visit Us</h2>
        <p>
          If you have any inquiries, business proposals, or simply want to say hello — feel free to reach out. Our support team is always ready to assist you.
        </p>

        <div className="map-container">
          <iframe
            title="Shopper Office Location"
            src="https://www.google.com/maps?q=Mall,+Main+Defense+Ave+Innovista+Rawal,+Defense+Avenue,+Islamabad,+Pakistan&output=embed"
            width="100%"
            height="350"
            style={{ border: 0, borderRadius: '12px' }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

        <p className="thanks">We look forward to connecting with you!</p>
      </div>
    </div>
  );
};

export default Offices;
