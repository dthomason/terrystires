import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="container">
        <div className="header">
          <h1 className="title">Terry's Roadside Tire Service</h1>
        </div>
        
        <div className="content">
          <div className="guarantee">
            <h2>LOWEST PRICE ON SERVICE<br/>OR IT'S FREE!</h2>
          </div>
          
          <div className="services">
            <ul>
              <li>FLEET MANAGEMENT</li>
              <li>NEW AND USED TIRE REPAIR AND REPLACEMENT</li>
              <li>SPECIALIZES IN FARM AND AG EQUIPMENT</li>
              <li>EMERGENCY ROADSIDE SERVICE</li>
              <li>AVAILABLE 24 / 7</li>
            </ul>
          </div>
          
          <div className="contact">
            <div className="contact-item">
              <span className="label">PHONE:</span>
              <a href="tel:209-484-4154">209-484-4154</a>
            </div>
            <div className="contact-item">
              <span className="label">EMAIL:</span>
              <a href="mailto:terryfleming150@gmail.com">terryfleming150@gmail.com</a>
            </div>
          </div>
        </div>
        
        <footer className="footer">
          <p>Professional Tire Service • Family Owned & Operated</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
