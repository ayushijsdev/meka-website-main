import React from 'react';
import './Strenghts.scss';
function Strengths({ info, header, isNumber }) {
  return (
    <div className='strenghts-wrapper'>
      <h2 className='sub_header_font fw-6'>{header}</h2>
      <div className='strenghts-info'>
        {info.map((item, index) => (
          <React.Fragment key={index}>
            <div className='goodchoice-info'>
              {isNumber && <h4 className='sub_part_header'>0 {index + 1}</h4>}
              <h3 className='sub_part_header fw-6'>{item.title}</h3>
              <h4 className='content_para fw-4'>{item.info}</h4>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default Strengths;
