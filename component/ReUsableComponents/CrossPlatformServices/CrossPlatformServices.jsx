import React from 'react';
import './CrossPlatfromServices.scss';
import { FaArrowRight } from 'react-icons/fa';
import Buttons from '../Buttons/Buttons';
import Link from 'next/link';
function CrossPlatformServices({
  title,
  detail,
  CrossplatformServices,
  style,
}) {
  return (
    <div
      className='CrossPlatformServices-wrapperr'
      style={style}
    >
      <div className='services-text-wrapper'>
        <h2 className='sub_header_font'>{title}</h2>
        <p className='content_para fw-4'>{detail}</p>
      </div>
      <div className='DevSection_wrapper'>
        {CrossplatformServices?.map((item, index) => (
          <div
            key={index}
            className='devSection_content crossservice-wrapper'
          >
            <div className='align-items-center justify-content-between'>
              <h2 className='sub_part_header sub_head_color'>{item.title}</h2>
            </div>
            <p className='content_para  sub_head_color'>{item.info}</p>
            <Link
              href={`${item.buttonLink}`}
              target='_blank'
            >
              <Buttons
                explorebtn={true}
                explorebtnName={item.buttonName}
              >
                {' '}
                {item.buttonName}
              </Buttons>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CrossPlatformServices;
