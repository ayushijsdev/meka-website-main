import React from 'react';
import './BlogSecPopupBox.scss';
import { blogheaderdata } from './Blogheaderdata';
import Link from 'next/link';
function BlogSecPopupBox({ setShowPopup }) {
  return (
    <div
      className='blogsec-popupbox-wrapper'
      onMouseLeave={() => setShowPopup('')}
    >
      {blogheaderdata.map((item, i) => (
        <div
          className='blogpopupbox-technologies'
          key={i}
        >
          <Link href={item.href}>
            <div className='subtech'>
              <div className='icon-title'>
                <div className='icon'> {item.img}</div>
                <h3 className='sub_part_header fw-4'>{item.title}</h3>
              </div>

              <div className='empty-div-info'>
                <div className='empty-div'></div>
                <p className='content_para  fw-4'>{item.info}</p>
              </div>
            </div>{' '}
          </Link>
        </div>
      ))}
    </div>
  );
}

export default BlogSecPopupBox;
