import React from 'react';
import './Buttons.scss';
import { FaArrowRight } from 'react-icons/fa';
function Buttons({
  buttonA,
  buttonAname,
  whiteButton,
  buttonWhiteName,
  explorebtnName,
  explorebtn,
  extraclass,
  buttonAextraclass,  
}) {
  return (
    <>
      {buttonA && (
        <div className='buttonA'>
          <button className={`content_para ${buttonAextraclass}`}>
            {buttonAname}
          </button>
        </div>
      )}
      {whiteButton && (
        <div className='button-white'>
          <button className='content_para'>{buttonWhiteName}</button>
        </div>
      )}
      {explorebtn && (
        <div className={`explore_btn ${extraclass}`}>
          <h5 className='content_para'>{explorebtnName} </h5>
          <FaArrowRight className='svg' />
        </div>
      )}
    </>
  );
}

export default Buttons;