import React from 'react';
import './ReactjsTechnology.scss';
import ReactjsTechnologylogo from './ReactjsTechnologylogo/ReactjsTechnologylogo';

function ReactjsTechnology({ title, info }) {
  return (
    <div className='reactjsTechnology-wrapper'>
      <div className='reactjstechnology-text-wrapper'>
        <h2 className='sub_header_font'>{title}</h2>
        <p className='content_para '>{info}</p>
      </div>
      <ReactjsTechnologylogo />
    </div>
  );
}

export default ReactjsTechnology;
