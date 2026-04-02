/* eslint-disable react/jsx-key */
import React from 'react';
import './AdvanceTechContent.scss';
import Link from 'next/link';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';

const AdvanceTechContent = (props) => {
  const { componentInfo, listStyle, islist, istext, backgroundColor, isIndex } =
    props;
  return (
    <div
      className='techContainer'
      style={{ backgroundColor: backgroundColor }}
    >
      <div className='techWrapper'>
        {componentInfo.map((item, index) => (
          <div key={index}>
            {isIndex && <h2>0 {index + 1}</h2>}
            <ul className='sub_part_header fw-6'>{item.heading}</ul>
            {islist && (
              <>
                {item.lists.map((list, i) => (
                  <li
                    className='content_para fw-4'
                    style={{ listStyle: listStyle }}
                    key={i}
                  >
                    {list}
                  </li>
                ))}
              </>
            )}
            {istext && (
              <>
                <h2 className='sub_part_header fw-6'>{item.title}</h2>
                <h3 className='content_para fw-4'>{item.detail}</h3>
              </>
            )}
          </div>
        ))}
        {/* <Link href='/contactus'>
          <button
            className='btn-class'
            whiteButton={true}
          >
            Get a Consultaion
          </button>
        </Link> */}
      </div>
    </div>
  );
};

export default AdvanceTechContent;
