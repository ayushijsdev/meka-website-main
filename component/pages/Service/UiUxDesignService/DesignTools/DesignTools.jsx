import React from 'react';
import './DesignTools.scss';
import DesignToolLogo from './DesignToolLogo/DesignToolLogo';
import { designtool } from './DesignTooldata';
function DesignTools() {
  return (
    <div>
      <div className='designtool-wrapper'>
        <div className='designtool-textwrapper'>
          <h2 className='sub_header_font fw-6'>
            Our expertise in software design tools
          </h2>
          <p className='content_para'>
            Drawing upon our proficiency across a spectrum of UI/UX design
            tools, clients can rest assured of receiving effective and visually
            enticing interfaces designed within established timelines.
          </p>
        </div>
        <div className='designtool-container'>
          {designtool.map((data, i) => (
            <DesignToolLogo
              key={i}
              {...data}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default DesignTools;
