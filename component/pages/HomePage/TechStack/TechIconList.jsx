import React from 'react';

const TechIconList = ({ imgSrc, subTitle }) => {
  return (
    <div>
      <div className='img'>
        <img
          src={imgSrc}
          alt='TechImage'
        />
      </div>
      <p className='content_para fw-4 sub_head_color mt-10'>{subTitle}</p>
    </div>
  );
};
export default TechIconList;
