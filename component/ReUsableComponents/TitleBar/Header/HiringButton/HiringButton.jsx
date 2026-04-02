import React from 'react';
import Link from 'next/link';
import './HiringButton.scss';
function HiringButton() {
  return (
    <Link href='/career'>
      <div className='hiringbutton-wrapper'>
        {/* <Career className='icon' /> */}
        <h4 className='content_para_info fw-6'>We're hiring</h4>
      </div>
    </Link>
  );
}

export default HiringButton;
