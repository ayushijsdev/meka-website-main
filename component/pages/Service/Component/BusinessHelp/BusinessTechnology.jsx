import React from 'react';
import './BusinessTechnology.scss';
import { BusiTechContent } from './BusinessTechdata';

const BusinessTechnology = () => {
  return (
    <>
      <div className='businessTechContainer '>
        {BusiTechContent.map((items, index) => (
          <div key={index}>
            <div className='disc-header'>
              <div className='disc'></div>
              <li className='sub_part_header'>{items.heading}</li>
            </div>
            <div className='business-tech-content'>
              <div className='div'></div>
              <p className='content_para'>{items.info}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default BusinessTechnology;
