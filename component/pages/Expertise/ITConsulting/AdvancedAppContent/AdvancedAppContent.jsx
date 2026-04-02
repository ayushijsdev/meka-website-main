import React from 'react';
import './AdvancedAppContent.scss';
function AdvancedAppContent({ appcontent }) {
  return (
    <div>
      <div className='Advanced-app-content-wrapper'>
        <div className='advanced-content-text-wrapper'>
          <h2 className='sub_header_font fw-6'>
            IT consulting services we provide
          </h2>
          <p className='content_para '>
            Smart IT solutions personalized to your business. From strategy to
            implementation, we help you work faster, safer, and smarter.
          </p>
        </div>
        <div className='app-contents-wrapper'>
          {appcontent.map((item, index) => (
            <div
              className='app-content-wrapper'
              key={index}
            >
              <div className='dot'></div>
              <div className='content-text'>
                <h2 className='sub_part_header fw-6'>{item.title}</h2>
                <p className='content_para'>{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdvancedAppContent;
