import React from 'react';
import './NewsLetter.css';

function NewsLetter() {
  return (
    <div className="newsletter">
      <h1>Get Exclusive Offers on Your Email</h1>
      <p>Subscribe to our newsletter and stay updated</p>

      <div className="newsletter-input">
        <input type="email" placeholder="Your Email Address" />
        <button>Subscribe</button>
      </div>
    </div>
  );
}

export default NewsLetter;