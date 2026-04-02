import React from 'react';
import './MemberDetail.scss';
import { FiMail } from 'react-icons/fi';
import { FaLinkedin } from 'react-icons/fa';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
import Link from 'next/link';

function MemberDetail({ memberdetail }) {
  return (
    <div className='detailpart-wrapper'>
      {memberdetail.map((item, index) => (
        <div
          key={index}
          className='memberdetail-content'
        >
          <img
            src={item.imageSrc}
            alt='member'
          />
          <div className='member-detail-container'>
            <div className='name-secialmedia-wrapper'>
              <h3 className='content_para'>{item.name}</h3>
              <div className='social-media'>
                <a
                  href='mailto:management@mekanism.cc?subject=Booking%20Inquiry&body=Hello%20Team'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <FiMail className='hire-icon' />
                </a>
                <a
                  href='https://www.linkedin.com/in/hiren-khira-%E0%A4%B9%E0%A4%BF%E0%A4%B0%E0%A5%87%E0%A4%A8%E0%A5%8D-%E0%A4%96%E0%A5%80%E0%A4%B0%E0%A4%BE-l-i-o-n-4246b0228/'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <FaLinkedin className='hire-icon' />
                </a>
              </div>
            </div>
            <h2 className='content_para'>{item.position}</h2>
            <Link
              href='https://calendly.com/hirenkhira'
              target='_blank'
            >
              <Buttons
                buttonA={true}
                buttonAname='Book Consultation'
              />
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MemberDetail;
