import React from 'react';
import './Demo.css';

function Demo() {
  return (
    <div className="demo-container">
      <h2>Project in Action</h2>
      <div className="demo-gifs">
        <div className="gif-container">
          <img src="https://via.placeholder.com/400x300.gif?text=Project+Demo+1" alt="Project Demo 1" />
          <p>Feature 1 in action.</p>
        </div>
        <div className="gif-container">
          <img src="https://via.placeholder.com/400x300.gif?text=Project+Demo+2" alt="Project Demo 2" />
          <p>Feature 2 in action.</p>
        </div>
        <div className="gif-container">
          <img src="https://via.placeholder.com/400x300.gif?text=Project+Demo+3" alt="Project Demo 3" />
          <p>Feature 3 in action.</p>
        </div>
      </div>
    </div>
  );
}

export default Demo;
