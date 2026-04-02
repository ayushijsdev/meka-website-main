import React from 'react';
import './IoSBuild.scss';

const IoSBuild = ({ title, info }) => {
  return (
    <>
      <div className='IoSBuildContainer'>
        <div className='IoSBuildWrapper'>
          <div className='IoSBuildContent'>
            <h3 className='sub_header_font'>{title}</h3>
            <p className='content_para '>{info}</p>
          </div>
          <div className='IoSBuildImage'>
            <img
              src='/images/IoSBuild/IoSBuild.png'
              alt='IoSBuild'
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default IoSBuild;
