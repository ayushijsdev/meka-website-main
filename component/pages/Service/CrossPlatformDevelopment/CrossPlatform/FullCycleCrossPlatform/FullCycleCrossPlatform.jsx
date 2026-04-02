import React from 'react';
import './FullCycleCrossPlatForm.scss';
import CrossPlatformAppName from './CrossPlatformAppName/CrossPlatformAppName';
import { GrReactjs } from 'react-icons/gr';
// import flutter from './../../../../../../assets/images/Flutter.png';
function FullCycleCrossPlatform() {
  return (
    <div className='fullcycle-wrapper'>
      <div className='fullycycle-text-wrapper'>
        <h1 className='sub_header_font fw-6'>
          Holistic Cross-Platform App Development Process
        </h1>
        <p className='pages-name content_para fw-4'>
          Continuous Support and Enhancement for Your Existing Cross-Platform
          Products
        </p>
      </div>
      <div className='crossplatformapp-container'>
        <CrossPlatformAppName
          icon={<GrReactjs className='icon' />}
          name='React native'
          info='Versatile Mobile Applications Designed to Seamlessly Operate Across Different Platforms and Serve Various Business Purposes.'
          buttonLink='/reactnative-page'
        />
        <CrossPlatformAppName
          icon={<img src='/images/Flutter.png' />}
          name='Flutter'
          info='Robust Applications Delivering Native-like Performance, Expanding Your User Base on iOS and Android'
          buttonLink='/flutter-page'
        />
      </div>
    </div>
  );
}

export default FullCycleCrossPlatform;
