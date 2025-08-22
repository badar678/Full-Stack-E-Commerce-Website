import React, { useState } from 'react'
import './NewsLetter.css'

export const NewsLetter = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageColor, setMessageColor] = useState('');

  const handleSubscribe = () => {
    if (!email.trim()) {
      setMessage('Please enter your email address');
      setMessageColor('red');
      return;
    }

    if (!email.includes('@')) {
      setMessage('Please enter a valid email address');
      setMessageColor('red');
      return;
    }

    setMessage('Successfully Subscribed!');
    setMessageColor('green');
    setEmail('');

    setTimeout(() => {
      setMessage('');
    }, 3000);
  };

  return (
    <>
      <div className="newsletter">
        <h1>Get Exclusive Offers On Your Email</h1>
        <p>Subscribe to our newsletter and stay updated</p>
        <div>
          <input
            type="email"
            placeholder="Your Email ID"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setMessage('');
            }}
          />
          <button onClick={handleSubscribe}>Subscribe</button>
        </div>
        {message && (
          <p style={{ color: messageColor, marginTop: '10px', fontWeight: 'bold' }}>
            {message}
          </p>
        )}
      </div>
      
      <hr style={{ 
  width: '1000px',
  border: 'none',
  borderRadius: '10px',
  height: '3px',
  background: '#c7c7c7',
  margin: 'auto'
}} />

    </>
  );
}

export default NewsLetter;
