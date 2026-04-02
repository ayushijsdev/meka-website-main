import React from 'react';
import './IoSAndroidDevSection.scss';
import { IosAndroidDetails } from './iosandroiddevdata';
import { FaArrowRight } from 'react-icons/fa';
const IoSAndroidDevSection = () => {
  return (
    <div className='IoSAndroidContainer'>
      <h2 className=' sub_header_font'>
        End-to-End iOS and Android App Creation
      </h2>
      <p className='content_para fw-4'>
        We offer cost-effective solutions tailored to your business and budget.
        Our services include custom development for businesses, creating MVPs to
        test startup ideas and launch products sooner. Additionally, our
        development teams provide support and enhancement for existing products.
        We focus on efficiency, ensuring your needs are met within your
        financial constraints.
      </p>
      <div className='IoSAndroidWrapper '>
        {IosAndroidDetails?.map((item, index) => (
          <div
            key={index}
            className='IoSAndroidContent'
          >
            <div className='img-arrow'>
              <FaArrowRight className='i' />
              <img
                src={item.img}
                alt='iosimage'
              />
            </div>
            <h3 className='sub_part_header'>{item.information}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};
export default IoSAndroidDevSection;
