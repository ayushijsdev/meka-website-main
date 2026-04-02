import React from 'react';
import './WebSiteApp.scss';
const WebSiteApp = () => {
  return (
    <div className='websiteapp-con'>
      <div className='websiteapp-wrapper'>
        <div className='websiteapp-text-wrapper'>
          <h2 className='sub_header_font fw-6'>
            Innovative web applications and websites
          </h2>
          <p className='webinfowidth  content_para '>
            Our web application development services accommodate startups,
            mid-sized firms, and enterprises, irrespective of complexity. We
            remain aligned with trends and cutting-edge technologies, dedicated
            to continuously enhancing and optimizing web solutions.
          </p>
        </div>
        {/* <div className='websiteapp-content'>
          <h2 className='sub_part_header fw-6'>Accessible</h2>
          <h2 className='sub_part_header fw-6'>Performant</h2>
          <h2 className='sub_part_header fw-6'>Responsive</h2>
          <h2 className='sub_part_header fw-6'>Secure</h2>
        </div> */}
      </div>
    </div>
  );
};

export default WebSiteApp;
