import React, { useState } from 'react';
import './DescriptionBox.css';

export const DescriptionBox = () => {
  const [activeTab, setActiveTab] = useState('description');

  return (
    <>
      <div className="descriptionbox">
        <div className="descriptionbox-navigator">
          <div
            className={`descriptionbox-nav-box ${activeTab === 'description' ? 'active' : 'fade'}`}
            onClick={() => setActiveTab('description')}
          >
            Description
          </div>
          <div
            className={`descriptionbox-nav-box ${activeTab === 'reviews' ? 'active' : 'fade'}`}
            onClick={() => setActiveTab('reviews')}
          >
            Reviews (122)
          </div>
        </div>

        <div className="descriptionbox-description">
          {activeTab === 'description' ? (
            <>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam commodi esse illo non sed cupiditate earum. Facere, corporis debitis enim exercitationem molestiae similique quo hic aut excepturi delectus, fugit iste!
              </p>
              <p>
                E-commerce websites typically display products... Praesentium consequuntur sed, quibusdam animi pariatur, expedita delectus sint vero esse modi nobis odio nulla.
              </p>
            </>
          ) : (
            <>
              <p>⭐️⭐️⭐️⭐️⭐️ - "Amazing product!"</p>
              <p>⭐️⭐️⭐️⭐️ - "Good quality, fast delivery."</p>
              <p>⭐️⭐️⭐️ - "Decent, but can be improved."</p>
              <p>... and 119 more reviews</p>
            </>
          )}
        </div>
      </div>

      <hr
        style={{
          width: '1000px',
          border: 'none',
          borderRadius: '10px',
          height: '3px',
          background: '#c7c7c7',
          margin: 'auto',
        }}
      />
    </>
  );
};

export default DescriptionBox;
