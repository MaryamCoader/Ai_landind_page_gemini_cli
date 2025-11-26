import React, { useEffect, useRef } from 'react';
import './Story.css';

function Story() {
  const sectionsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      {
        threshold: 0.1,
      }
    );

    sectionsRef.current.forEach((section) => {
      if (section) {
        observer.observe(section);
      }
    });

    return () => {
      sectionsRef.current.forEach((section) => {
        if (section) {
          observer.unobserve(section);
        }
      });
    };
  }, []);

  return (
    <div className="story-container">
      <div className="story-section" ref={(el) => (sectionsRef.current[0] = el)}>
        <h2>Section 1: The Beginning</h2>
        <p>This is the first section of our story. It will animate on scroll.</p>
      </div>
      <div className="story-section" ref={(el) => (sectionsRef.current[1] = el)}>
        <h2>Section 2: The Middle</h2>
        <p>This is the second section of our story. It will also animate on scroll.</p>
      </div>
      <div className="story-section" ref={(el) => (sectionsRef.current[2] = el)}>
        <h2>Section 3: The End</h2>
        <p>This is the final section of our story. It will have a cool animation too.</p>
      </div>
    </div>
  );
}

export default Story;
