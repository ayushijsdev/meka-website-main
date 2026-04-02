import React from 'react';
import './ERPSolve.scss';
import Challenges from './Challenges/Challenges';
function HRMSolve({ challengesCrmData, title, info, islist }) {
  return (
    <div className='erp-solve-wrapper'>
      <div className='erp-solve-text-wrapper'>
        <h2 className='sub_header_font fw-6'>{title}</h2>
        <p className='content_para'>{info}</p>
      </div>
      <div className='challenges-container'>
        {challengesCrmData.map((data, i) => (
          <Challenges
            key={i}
            {...data}
            islist={islist}
          />
        ))}
      </div>
    </div>
  );
}

export default HRMSolve;
