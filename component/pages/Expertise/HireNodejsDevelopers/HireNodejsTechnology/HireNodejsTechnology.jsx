import React from 'react';
import HireNodejsTechLogo from './HireNodejsTechnologyLogos/HireNodejsTechLogo';
import './HireNodejsTechnology.scss';
function HireNodejsTechnology({ title, info }) {
  return (
    <div className='flutterTechnology-wrapper'>
      <div className='fluttertechnology-text-wrapper'>
        <h2 className='sub_header_font'>{title}</h2>
        <p className='content_para '>{info}</p>
      </div>
      <HireNodejsTechLogo />
    </div>
  );
}

export default HireNodejsTechnology;
