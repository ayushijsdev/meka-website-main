import React from 'react';

import './HealthLife.scss';

function HealthLife() {
  const healthcontent = [
    {
      heading: 'Happy Workplace',
      info: 'At Mekanism Technologies, we celebrate festivals and sports events that keep our team energized, connected, and motivated—both inside the workplace and beyond.',
    },
    {
      heading: 'Shared Celebrations',
      info: 'At Mekanism Technologies, festivals unite us as one family, celebrating Diwali, Holi, Christmas, and more—spreading joy, culture, inclusivity, and a true sense of belonging.',
    },
  ];
  return (
    <div className='healthylifestyle-wrapper'>
      <div className='healthylifestyle-text-wrapper'>
        <h2 className='sub_header_font fw-6'>Vibrant Workspace</h2>
        <p className='content_para fw-4'>
          At Mekanism Technologies, we celebrate everything — from Diwali, Holi,
          and Christmas to sports events and team games.
        </p>
      </div>
      <div className='healthylifestyle-content'>
        <div className='row-1'>
          <img
            className='img1'
            src='/images/AboutUs/01.png'
          />
          <img
            className='img2'
            src='/images/AboutUs/02.png'
          />
          <img
            className='img3'
            src='/images/AboutUs/03.png'
          />
        </div>
        <div className='row-2'>
          <img
            className='img4'
            src='/images/AboutUs/04.png'
          />
          <img
            className='img5'
            src='/images/AboutUs/05.png'
          />
          <img
            className='img6'
            src='/images/AboutUs/06.png'
          />
        </div>
      </div>
    
    </div>
  );
}

export default HealthLife;
