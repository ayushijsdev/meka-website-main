import React from 'react';
import './CoreIndustyDetails.scss';
import { FaArrowRight } from 'react-icons/fa';
const CoreIndustryDetails = ({
  title,
  contentItems,
  isinfo,
  isList,
  contectinfo,
}) => {
  return (
    <div className='contentBoxData'>
      <div className='CoreIndutryBox'>
        <div className='CoreIndustryWrapper'>
          <h3 className='sub_part_header'>{title}</h3>
          <div className='arrow-wrapper'>
            <FaArrowRight className='svg' />
          </div>
        </div>
        <ul>
          {isList && (
            <>
              {contentItems.map((list, index) => (
                <li
                  className='content_para'
                  key={index}
                >
                  {list}
                </li>
              ))}
            </>
          )}
        </ul>
        <ul>
          {isinfo && (
            <div className='info'>
              {contectinfo.map((info, i) => (
                <li
                  className='content_para'
                  key={i}
                >
                  {info}
                </li>
              ))}
            </div>
          )}
        </ul>
      </div>
    </div>
  );
};
export default CoreIndustryDetails;
