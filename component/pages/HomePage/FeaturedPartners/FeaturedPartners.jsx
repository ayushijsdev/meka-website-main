import React from 'react';
import './FeaturedPartners.scss';
import ClientsLogos from './ClientsLogos';

function FeaturedPartners() {
  return (
    <div className='featuredpartner-container'>
      <div className='features-description'>
        <h1 className='sub_header_font fw-6'>
          Highlighted Partnerships & Clientele
        </h1>
        <p className='content_para fw-4'>
          Clients and partners we’ve worked with frequently recommend us to
          others thanks to our individual approach to tech problems.
        </p>
      </div>
      <ClientsLogos />
    </div>
  );
}

export default FeaturedPartners;
