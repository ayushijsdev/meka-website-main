import React from 'react';
import './ShareThisVccancy.scss';
import { FaFacebookF, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
function ShareThisVaccancy() {
  return (
    <div className='sharethis-vaccancy-wrapper'>
      <h2 className='sub_part_header fw-6'>Share this vacancy</h2>
      <div className='socialmedia-container'>
        <a
          href='https://www.linkedin.com/company/mekanism-electronics-pvtltd'
          target='_blank'
          rel='noopener noreferrer'
          style={{ color: 'inherit', textDecoration: 'none' }}
        >
          <FaLinkedinIn className='i' />
        </a>
      </div>
    </div>
  );
}

export default ShareThisVaccancy;
