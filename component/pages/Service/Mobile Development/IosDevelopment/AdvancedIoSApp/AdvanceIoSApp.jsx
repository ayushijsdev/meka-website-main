import React from 'react';
import './AdvanceIoSApp.scss';
import AdvancedIoSAppContent from '../AdvancedIoSAppContent/AdvancedIoSAppContent';

const AdvanceIoSApp = () => {
  return (
    <div className='AdvanceContainer'>
      <div className='AdvanceWrapper'>
        <h2 className='sub_header_font'>
          Innovative Solutions for Sophisticated Web Applications
        </h2>
        <p className='content_para'>
          We aim to integrate tools and services that optimize the user
          experience in your final product, without restricting functional
          requirements.
        </p>
      </div>
      <AdvancedIoSAppContent />
    </div>
  );
};

export default AdvanceIoSApp;
