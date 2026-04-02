import React from 'react';
import './DetailContent.scss';
import { FaCheck } from 'react-icons/fa';

function DetailContent({
  extraClassName,
  fontWeight,
  fontSize,
  isinfo,
  detailcontent,
}) {
  return (
    <div className='DetailContent-wrapper'>
      {detailcontent.map((item, index) => (
        <div
          key={index}
          className='detail-contents'
        >
          <div className='detailcontent-text-wrapper'>
            <FaCheck className='icon' />
            <h2
              className={`sub_part_header${
                extraClassName ? ` ${extraClassName}` : ''
              }`}
              style={{ fontWeight: fontWeight, fontSize: fontSize }}
            >
              {item.name}
            </h2>
          </div>
          <div className='detailcontent-info-wrapper'>
            <div className='div'></div>
            {isinfo && <p className='content_para'>{item.info}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

export default DetailContent;
