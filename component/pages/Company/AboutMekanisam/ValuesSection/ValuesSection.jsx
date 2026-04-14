import React from 'react';
import { mekavaluedata } from './ValuesSectionData';
import './ValuesSection.scss';

function ValuesSection() {
  return (
    <div>
      <div className='aboutmekavalue-wrapper'>
        <h3 className='sub_part_header fw-4'>
          Being on the market since 2017, we have managed to gain the trust and
          respect from our clients. Long- term relationships and happy customers
          have always been our main goals.
        </h3>
        <div className='values-wrapper'>
          <h2 className='sub_header_font fw-6'>Our Values</h2>
          {mekavaluedata.map((item, i) => (
            <div key={i}>
              <h4 className='sub_part_header fw-6'>{item.heading}</h4>
              <p className='content_para  fw-4'>{item.info}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ValuesSection;
