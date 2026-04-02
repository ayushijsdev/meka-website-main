import React from 'react';
import '../DevSection/DevSection.scss';
import { FaArrowRight } from 'react-icons/fa';

const DevSection = ({
  DevSectionContent,
  isInfo,
  islink,
  className,
  title,
  info,
  liclass,
  arrowclass,
  isContent,
  extraclassname,
}) => {
  return (
    <>
      <div className='DevSection_container'>
        {isContent && (
          <div className='text-wrapper-devsec'>
            <h1 className='sub_header_font fw-6'>{title}</h1>
            <p className='content_para fw-4'>{info}</p>
          </div>
        )}
        <div className={`DevSection_wrapper ${className}`}>
          {DevSectionContent?.map((item, index) => (
            <div
              key={index}
              className={`devSection_content ${extraclassname}`}
            >
              <div>
                <h2 className='sub_part_header'>{item.title}</h2>

                {/* <div className={`arrow-wrapper ${arrowclass}`}>
                  <FaArrowRight className='svg' />
                </div> */}
              </div>
              {isInfo && <p className='content_para'>{item.info}</p>}
              {islink && (
                <ul>
                  {item.list.map((list, i) => (
                    <li
                      className={`content_para fw-4 ${liclass}`}
                      key={i}
                    >
                      {list}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
export default DevSection;
