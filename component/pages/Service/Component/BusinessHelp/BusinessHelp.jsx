import React from 'react';
import './BusinessHelp.scss';
import BusinessTechnology from './BusinessTechnology';

const BusinessHelp = () => {
  return (
    <>
      <div className='HelpContainer'>
        <div className='helpWrapper '>
          <h2 className='sub_header_font'>How can we assist you?</h2>
          <p className='content_para'>
            As a software developer company, we provide a vast array of
            modernization choices for your software.
          </p>
        </div>
        <BusinessTechnology />
      </div>
    </>
  );
};

export default BusinessHelp;
