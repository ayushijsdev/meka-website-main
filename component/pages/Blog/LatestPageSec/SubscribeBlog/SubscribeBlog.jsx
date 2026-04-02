import React from 'react';
import './SubscribeBlog.scss';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
function SubscribeBlog() {
  return (
    <div>
      <div className='subscribe-blog-wrapper'>
        <div className='subscription-text-btn-wrapper'>
          <div className='text-wrapper'>
            <h1 className='sub_header_font fw-6'>Subscribe to our blog</h1>
            <p className='content_para fw-4'>
              Join 2,000 subscribers receiving weekly emails with fresh tech
              insights.
            </p>
          </div>
          {/* <button className='content_para fw-4'>Subcribe</button> */}
          <Buttons
            buttonWhiteName='Subcribe'
            whiteButton={true}
          />
        </div>
        <div className='clip-path-wrapper'></div>
      </div>
    </div>
  );
}

export default SubscribeBlog;
