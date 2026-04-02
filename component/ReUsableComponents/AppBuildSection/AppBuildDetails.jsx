import React from 'react';
import './AppBuildDetails.scss';

const AppBuildDetails = (props) => {
  const { contentDetails } = props;

  return (
    <div className='AppBuildContainer'>
      {contentDetails.map((item, i) => (
        <div
          className='text-wrapper'
          key={i}
        >
          <h2 className='sub_header_font'>{item.heading}</h2>
          <p className='content_para '>{item.info}</p>
        </div>
      ))}
    </div>
  );
};

export default AppBuildDetails;
