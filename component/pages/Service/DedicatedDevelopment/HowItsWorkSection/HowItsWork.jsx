import React from 'react';
import './HowItsWork.scss';
import PrevNextSection from './PrevNextSection/PrevNextSection';

function HowItsWork({ title, info, prenextDedicated }) {
  return (
    <div className='howitswork-wrapper'>
      <div className='howitswork-contant'>
        <h1 className='sub_header_font fw-6'>{title}</h1>
        <p className='content_para '>{info}</p>
        <PrevNextSection info={prenextDedicated} />
      </div>
    </div>
  );
}

export default HowItsWork;
