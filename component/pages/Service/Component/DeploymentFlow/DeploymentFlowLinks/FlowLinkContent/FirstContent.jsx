import React from 'react';
import './DescoveryPhase.scss';
import { FaArrowRight } from 'react-icons/fa';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
import Link from 'next/link';
function FirstContent() {
  return (
    <div className='flowlinkcontent-wrapper'>
      <div className='title-description'>
        <h1>Initial Touchpoint</h1>
        <p>
          When you submit a request on our website, it is promptly directed to
          our manager. Our manager than reaches out to you within 24 hours to
          arrange a meeting for an in-depth discussion about your project. Here,
          you get to outline your requirements and end goals. Subsequently, our
          specialist will furnish you with a primary quote and insight into the
          potential scope of your project.
        </p>
      </div>
      <div className='contentregarding-staff'>
        <h1>Staff</h1>
        <p>Business development manager</p>
        <Link
          href='https://calendly.com/hirenkhira'
          target='_blank'
        >
          <Buttons
            explorebtn={true}
            explorebtnName='Book a Consultation '
          />
        </Link>
      </div>
    </div>
  );
}

export default FirstContent;
