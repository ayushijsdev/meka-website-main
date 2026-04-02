import React from 'react';
import './NeedDiscoveryPhase.scss';
import { FaCheck } from 'react-icons/fa';

function NeedDiscoveryPhase({ header, phasecontents, isCheck }) {
  return (
    <div>
      <div className='need-discovery-phase-wrapper'>
        <h1 className='sub_header_font fw-6'>{header}</h1>
        <div className='discovery-phases-wrapper'>
          {phasecontents.map((item, i) => (
            <div
              className='discovery-phase-wrapper'
              key={i}
            >
              <h1 className='sub_part_header fw-6'>
                {isCheck && <FaCheck className='done' />} {item.title}
              </h1>
              <p className='content_para'>{item.info}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NeedDiscoveryPhase;
