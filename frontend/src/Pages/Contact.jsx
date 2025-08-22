import React, { useState } from 'react';
import axios from 'axios'; // ✅ Added axios
import '../Pages/CSS/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:4000/contact', formData); // ✅ Send data to backend

      if (response.data.success) {
        alert('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' }); // ✅ Clear form
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Error sending contact form:', error);
      alert('Server error. Please try again later.');
    }
  };

  return (
    <div className="contact">
      <div className="contact-container">
        <h1>Contact Us</h1>
        <p>
          Have a question, suggestion, or need help? We're here to assist you. Just fill out the form below or reach out using the information provided.
        </p>

        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={formData.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            value={formData.email}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            required
            value={formData.message}
            onChange={handleChange}
          ></textarea>
          <button type="submit">Send Message</button>
        </form>

        <div className="contact-details">
          <h2>Our Office</h2>
          <p>
            SHOPPER<br />
            Mall, Main Defense Ave Innovista Rawal,<br />
            Defense Avenue, Islamabad, Pakistan
          </p>

          <h2>Email</h2>
          <p>support@shopper.com</p>

          <h2>Phone</h2>
          <p>+92 300 1234567</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
