import React from 'react';
import './CompanyPopupBox.scss';
import { MdKeyboardArrowRight } from 'react-icons/md';
import Link from 'next/link';
import { Blogpost, Career, Fqas, Meka } from 'icons/icons';
function CompanyPopupBox({ setShowPopup }) {
  return (
    <div
      className='companypopupbox-wrapper'
      onMouseLeave={() => setShowPopup('')}
    >
      <div className='companypopup-container'>
        <Link href='/aboutMeka'>
          <div className='img-techname'>
            <Meka className='icon' />
            <h3 className='sub_part_header fw-4'>About Mekanism</h3>
          </div>
        </Link>
        <Link href='/career'>
          <div className='img-techname'>
            <Career className='icon' />
            <h3 className='sub_part_header fw-4'>Career</h3>
          </div>
        </Link>
        <Link href='/FqaSec'>
          <div className='img-techname'>
            <Fqas className='icon' />
            <h3 className='sub_part_header fw-4'>FAQ</h3>
          </div>
        </Link>
      </div>
      {/* <div className='latest-blog-post-wrapper'>
        <div className='img-techname'>
          <Blogpost className='icon' />
          <h3 className='content_para fw-4'>Latest Blog Post</h3>
        </div>
        <div className='sunmenu-content'>
          <div className='techname-arrow'>
            <h4 className='content_para fw-4'>Online Streaming</h4>
            <MdKeyboardArrowRight className='i' />
          </div>
          <div className='techname-arrow'>
            <h4 className='content_para fw-4'>E-learning platform</h4>
            <MdKeyboardArrowRight className='i' />
          </div>
          <div className='techname-arrow'>
            <h4 className='content_para fw-4'>Uber Eats-like app</h4>
            <MdKeyboardArrowRight className='i' />
          </div>
        </div>
      </div> */}
    </div>
  );
}

export default CompanyPopupBox;
