import React from 'react';
import './SocialMedia.scss';
function Socialmedia() {
  return (
    <div className='socialmedia-wrapper'>
      <a
        href='https://www.linkedin.com/company/mekanism-electronics-pvtltd'
        target='_blank'
        rel='noopener noreferrer'
      >
        <img src='images/linkdin.png' />
      </a>
      <a
        href='https://www.instagram.com/mekanism_ms/#'
        target='_blank'
        rel='noopener noreferrer'
      >
        <img src='images/instagram.png' />
      </a>
    </div>
  );
}

export default Socialmedia;
