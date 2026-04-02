import React from 'react';
import './HireFluttertechnology.scss';
import Hirefluttertechlogos from './Hirefluttertechlogos/Hirefluttertechlogos';
function Hirefluttertechnology({ title, info }) {
  return (
    <div className='flutterTech-container'>
      <div className='flutterTechnology-wrapper'>
        <div className='fluttertechnology-text-wrapper'>
          <h2 className='sub_header_font'>{title}</h2>
          <p className='content_para '>{info}</p>
        </div>
        <Hirefluttertechlogos />
      </div>
    </div>
  );
}

export default Hirefluttertechnology;
