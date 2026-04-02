import React from 'react';
import './DesignForMobileWeb.scss';
import DesignForMobileCard from './DesignForMobileCard/DesignForMobileCard';

function DesignForMobileWeb({ designcard }) {
  return (
    <div>
      <div className='Designformobileweb-wrapper'>
        <div className='designformobile-text-wrapper'>
          <h2 className='sub_header_font fw-6'>
            Design for mobile and web products
          </h2>
          <p className='content_para'>
            We use the best design practices so that our platforms have a unique
            style and brand identity, which makes the user experience consistent
            and professional.
          </p>
        </div>
        <div className='designcards-container'>
          {designcard.map((data, i) => (
            <DesignForMobileCard
              key={i}
              {...data}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default DesignForMobileWeb;
