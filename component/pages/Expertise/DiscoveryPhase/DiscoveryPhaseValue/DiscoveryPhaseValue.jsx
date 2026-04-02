import React from 'react';
import './DiscoveryPhaseValue.scss';
import DiscoveryValueCard from './DiscoveryValueCard/DiscoveryValueCard';

function DiscoveryPhaseValue({ title, info, discoveryphasedata }) {
  return (
    <div className='discovery-value-wrapper'>
      <div className='discovery-value-text-wrapper'>
        <h1 className='sub_header_font fw-6'>{title}</h1>
        <p className='content_para'>{info}</p>
      </div>
      <div className='discoverycard-wrapper'>
        {discoveryphasedata.map((data, index) => (
          <DiscoveryValueCard
            {...data}
            key={index}
          />
        ))}
      </div>
    </div>
  );
}

export default DiscoveryPhaseValue;
