/* eslint-disable react/jsx-key */
import React from 'react';
import './BlogSection.scss';
import LatestInsights from './LatestInsights/LatestInsights';
import { FaArrowRight } from 'react-icons/fa';
import Buttons from '../Buttons/Buttons';

function BlogSection({ data, header, isButton }) {
  return (
    <>
      <div className='text-wrapper-blog'>
        <h2 className='sub_header_font fw-6'>{header}</h2>
        {/* <h2 className='sub_header_font fw-6 title'>{title}</h2> */}
        {isButton && (
          <Buttons
            explorebtn={true}
            explorebtnName='Read more'
            extraclass='explore-btn'
          />
        )}
      </div>
      <div className='wrapper-blogger'>
        <div className='blogsection-wrapper'>
          <div className='blogcard-container'>
            {data.map((d, index) => (
              <LatestInsights
                {...d}
                key={index}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default BlogSection;
