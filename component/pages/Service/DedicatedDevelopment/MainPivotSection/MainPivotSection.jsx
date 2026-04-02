import React from 'react';
import './MainPivotSection.scss';
function MainPivotSection({ info }) {
  return (
    <div>
      <div className='mainpivotsection-wrapper'>
        <div className='mainpivotsection-hedaing'>
          <h2 className='sub_header_font fw-6'>
            Fundamental pillars in engaging with a dedicated team
          </h2>
          <p className='content_para'>
            Your full involvement in the process is crucial for fostering
            productive collaboration and expediting the assembly of the
            dedicated development team.
          </p>
        </div>
        <div className='mainpivotsection-info'>
          {info.map((item, index) => (
            <div
              className='mainpivotsection-info-text'
              key={index}
            >
              <h3 className='sub_part_header fw-6'>{item.title}</h3>
              <p className='content_para'>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MainPivotSection;
