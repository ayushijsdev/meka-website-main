import React from 'react';
import './Recognition.scss';
import RecognitionLogo from './RecognitionLogo/RecognitionLogo';
function Recognition({ recognitionlogo }) {
  return (
    <div className='recognition-wrapper'>
      <div className='recognition-text-wrapper'>
        <h2 className='sub_header_font fw-6'>
          Appreciation for our design work
        </h2>
        <p className='content_para fw-4'>
          Esteemed rating and review platforms consistently rank Mekanism among
          the top-tier software development companies, attributing our technical
          assistance as a distinguishing factor.
        </p>
      </div>
      <div className='recognization-logo-wrapper'>
        <div className='recognitionlogo-container'>
          {recognitionlogo.map((data, i) => (
            <RecognitionLogo
              key={i}
              {...data}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Recognition;
